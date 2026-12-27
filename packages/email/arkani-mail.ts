import { existsSync } from 'node:fs';
import path from 'node:path';
import type { SendMailOptions, Transporter } from 'nodemailer';

import { GREETING_NAME } from './arkani-greeting';

/*
 * The last step of every email, in one place for all of them (Kiyan KN-2793):
 *
 * - The Arkani pictures (header with the logo, mark, badge) go inside the email. A picture that
 *   loads from the internet is hidden by many mail apps until the reader allows it, and the
 *   email then has no logo at all. Kiyan's own emails already carry theirs.
 * - The greeting gets the name of the person the email is addressed to, or "Hello," without one.
 *
 * A picture whose file cannot be found keeps its web address, so the email still goes out.
 */

/** Where the server finds the app's public files: the same folder the certificate logo uses. */
const PICTURE_FOLDER = path.join(process.cwd(), 'public/static/arkani');

const PICTURE = /src="[^"]*\/static\/arkani\/([a-z0-9-]+\.(?:jpg|png))"/g;

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/** The one person the email is addressed to; none for several people or a bare address. */
const recipientName = (to: SendMailOptions['to']): string => {
  const people = Array.isArray(to) ? to : [to];
  const [person] = people;

  if (people.length !== 1 || !person || typeof person === 'string') {
    return '';
  }

  const name = person.name.replace(/\s+/g, ' ').trim();

  // Some documents carry the address as the name: "Hi sara@example.com," reads like a machine.
  return name.includes('@') ? '' : name;
};

export const greet = (body: string, name: string): string =>
  name
    ? body.replaceAll(GREETING_NAME, () => name)
    : body.replaceAll(`Hi ${GREETING_NAME},`, 'Hello,').replaceAll(GREETING_NAME, '');

export const embedPictures = (html: string, folder: string) => {
  const files = new Set<string>();

  const embedded = html.replace(PICTURE, (original, file: string) => {
    if (!existsSync(path.join(folder, file))) {
      return original;
    }

    files.add(file);

    return `src="cid:arkani-${file}"`;
  });

  const attachments = [...files].map((file) => ({
    filename: file,
    path: path.join(folder, file),
    cid: `arkani-${file}`,
    contentDisposition: 'inline' as const,
  }));

  return { html: embedded, attachments };
};

export const finishArkaniMail = (data: SendMailOptions, folder: string = PICTURE_FOLDER) => {
  const name = recipientName(data.to);

  if (typeof data.text === 'string') {
    data.text = greet(data.text, name);
  }

  if (typeof data.html === 'string') {
    const { html, attachments } = embedPictures(greet(data.html, escapeHtml(name)), folder);

    data.html = html;
    data.attachments = [...(data.attachments ?? []), ...attachments];
  }
};

/** Adds the step to a transporter, before nodemailer writes the message. */
export const withArkaniMail = (transporter: Transporter): Transporter => {
  transporter.use('compile', (mail, callback) => {
    try {
      finishArkaniMail(mail.data);
      callback();
    } catch (err) {
      callback(err instanceof Error ? err : new Error(String(err)));
    }
  });

  return transporter;
};
