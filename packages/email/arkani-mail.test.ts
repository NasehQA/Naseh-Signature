import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { createTransport } from 'nodemailer';

import { GREETING_NAME } from './arkani-greeting';
import { finishArkaniMail, withArkaniMail } from './arkani-mail';

/* Run with `npx tsx --test packages/email/arkani-mail.test.ts`. */

const FOLDER = path.join(__dirname, '../../apps/remix/public/static/arkani');
const HTML =
  `<img src="https://sign.example.com/static/arkani/header.jpg" alt="arkani">` +
  `<h1>Please sign</h1><p>Hi ${GREETING_NAME},</p>` +
  `<img src="https://sign.example.com/static/arkani/theqa.png">`;

void test('the pictures go inside the email, each once', () => {
  const data = { to: 'a@example.com', html: HTML + HTML, attachments: [{ filename: 'signed.pdf' }] };

  finishArkaniMail(data, FOLDER);

  assert.doesNotMatch(data.html, /src="http/);
  assert.match(data.html, /src="cid:arkani-header\.jpg"/);
  assert.deepEqual(
    data.attachments.map((a) => a.filename),
    ['signed.pdf', 'header.jpg', 'theqa.png'],
  );
});

void test('a missing picture keeps its address and the email still goes', () => {
  const data = { to: 'a@example.com', html: HTML };

  finishArkaniMail(data, '/nowhere');

  assert.match(data.html, /src="https:\/\/sign\.example\.com\/static\/arkani\/header\.jpg"/);
});

void test('the greeting names the person, as text, in both bodies', () => {
  const to = { name: 'Sara <b>Haddad</b>', address: 'sara@example.com' };

  for (const recipient of [to, [to]]) {
    const data = { to: recipient, html: HTML, text: `Hi ${GREETING_NAME},` };

    finishArkaniMail(data, FOLDER);

    assert.match(data.html, /Hi Sara &lt;b&gt;Haddad&lt;\/b&gt;,/);
    assert.equal(data.text, 'Hi Sara <b>Haddad</b>,');
  }
});

void test('no name, an address as the name, or several people: "Hello,"', () => {
  const sara = { name: 'Sara', address: 'sara@example.com' };

  for (const to of [
    'sara@example.com',
    { name: '', address: 'sara@example.com' },
    { name: 'sara@example.com', address: 'sara@example.com' },
    [sara, sara],
  ]) {
    const data = { to, html: HTML, text: `Hi ${GREETING_NAME},` };

    finishArkaniMail(data, FOLDER);

    assert.match(data.html, /<p>Hello,<\/p>/);
    assert.equal(data.text, 'Hello,');
  }
});

void test('the mailer runs it on a real message', async () => {
  const previous = process.cwd();

  const mailer = withArkaniMail(createTransport({ streamTransport: true, buffer: true }));
  const sent = await mailer.sendMail({
    from: 'sign@example.com',
    to: { name: 'Sara', address: 'sara@example.com' },
    subject: 'Please sign',
    html: HTML,
  });

  assert.equal(process.cwd(), previous);
  assert.match(String(sent.message), /Hi Sara,/);
  assert.doesNotMatch(String(sent.message), /arkani-recipient-name/);
});

void test('every email uses the Arkani frame and no internet picture of its own', () => {
  const read = (folder: string) =>
    readdirSync(path.join(__dirname, folder))
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => ({ file, source: readFileSync(path.join(__dirname, folder, file), 'utf8') }));

  const templates = read('templates');

  assert.ok(templates.length > 20);

  for (const { file, source } of templates) {
    assert.match(source, /<ArkaniEmailLayout/, `${file} must use ArkaniEmailLayout`);
  }

  for (const { file, source } of [...templates, ...read('template-components')]) {
    assert.doesNotMatch(source, /<(?:img|Img)\b/, `${file} must not draw a picture of its own`);
  }
});

void test('only the mailer talks to the mail server', () => {
  assert.match(readFileSync(path.join(__dirname, 'mailer.ts'), 'utf8'), /withArkaniMail\(getTransport\(\)\)/);
});
