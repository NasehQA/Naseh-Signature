import type { CSSProperties } from 'react';

/*
 * The inline styles of the Arkani email design (Drew's client email pack, 6 Dec 2026),
 * copied from the pack's HTML and from Kiyan's own build of it
 * (src/lib/services/email/client-email/styles.ts) so both send the same look.
 *
 * Fonts: Season Mix (headings) and Degular Display (body) are named first, but no
 * @font-face loads them: the files we have are trial copies and must not ship. Every
 * mail app therefore draws the Georgia and Arial fallbacks, as Kiyan does until the
 * licensed files exist.
 */

export const SERIF = "'Season Mix',Georgia,'Times New Roman',serif";
export const SANS = "'Degular Display',Arial,Helvetica,sans-serif";

/** The company line under every email, before the arkani.ai link. */
export const ARKANI_COMPANY_LINE = 'ARKANI HOLDING LLC, Doha, Qatar';
export const ARKANI_SITE_URL = 'https://arkani.ai';
export const ARKANI_CONTACT_ADDRESS = 'success@arkani.ai';

/** The THEQA certificate the badge under the footer links to (same as Kiyan's emails). */
export const THEQA_CERT_URL =
  'https://theqa.qa/certificates/details/536c73f7-b926-4078-93fa-bde1f9031f1e';

/** The Arkani pictures, served by the app from public/static/arkani/. */
export const ARKANI_ASSETS = {
  header: '/static/arkani/header.jpg',
  backdrop: '/static/arkani/backdrop.jpg',
  mark: '/static/arkani/mark.png',
  theqa: '/static/arkani/theqa.png',
} as const;

/** Mail-client resets and the narrow-screen padding (the pack's head `<style>`). */
export const BASE_CSS = [
  'body{margin:0;padding:0;-webkit-text-size-adjust:100%}',
  'img{border:0;line-height:100%;outline:none;text-decoration:none}',
  '@media (max-width:600px){.ark-px{padding-left:22px!important;padding-right:22px!important}}',
].join('');

export const PAGE_BG = '#fbf9f6';

export const bodyStyle: CSSProperties = { margin: 0, padding: 0, background: PAGE_BG };

export const backdropStyle = (url: string): CSSProperties => ({
  borderCollapse: 'collapse',
  background: `${PAGE_BG} url(${url}) center top/100% auto no-repeat`,
});

export const cardStyle: CSSProperties = {
  width: '100%',
  maxWidth: '600px',
  borderCollapse: 'separate',
  background: '#ffffff',
  border: '1px solid #ece6df',
  borderRadius: '16px',
  boxShadow: '0 18px 40px -18px rgba(60,40,30,.28)',
};

export const headerImgStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: 'auto',
  border: 0,
  borderRadius: '16px 16px 0 0',
};

export const contentCellStyle: CSSProperties = { padding: '10px 44px 38px', textAlign: 'left' };

/** The issuing company's own logo, above the heading (per-document or team branding). */
export const companyLogoStyle: CSSProperties = {
  display: 'block',
  height: '40px',
  width: 'auto',
  maxWidth: '200px',
  border: 0,
  margin: '0 0 18px',
};

export const headingStyle: CSSProperties = {
  margin: 0,
  font: `300 32px/1.2 ${SERIF}`,
  color: '#1d1c20',
  letterSpacing: '-.01em',
};

export const paragraphStyle: CSSProperties = {
  margin: '16px 0 0',
  font: `400 16px/1.6 ${SANS}`,
  color: '#3a3438',
};

export const strongStyle: CSSProperties = { color: '#1d1c20', fontWeight: 600 };

export const noteStyle: CSSProperties = {
  margin: '14px 0 0',
  font: `400 14px/1.5 ${SANS}`,
  color: '#8a8288',
  textAlign: 'center',
};

/** Kiyan's footnote: the pack's note, aligned with the text instead of centred. */
export const footnoteStyle: CSSProperties = { ...noteStyle, textAlign: 'left' };

export const linkStyle: CSSProperties = { color: '#864C2F', textDecoration: 'none' };

export const signOffStyle: CSSProperties = {
  margin: '26px 0 0',
  font: `400 16px ${SANS}`,
  color: '#1d1c20',
};

export const dividerStyle: CSSProperties = {
  height: '1px',
  background: '#eee8e2',
  margin: '28px 0 18px',
};

export const questionsStyle: CSSProperties = {
  margin: 0,
  font: `400 14px/1.6 ${SANS}`,
  color: '#6e6870',
};

export const footerStyle: CSSProperties = {
  margin: '20px 0 0',
  font: `400 12.5px/1.7 ${SANS}`,
  color: '#8a8288',
  textAlign: 'center',
};

export const footerLinkStyle: CSSProperties = { color: '#6e6870' };

export const badgeImgStyle: CSSProperties = {
  display: 'block',
  width: '150px',
  height: '44px',
  border: 0,
};

/** The pack's mark list (TPL-01): a small Arkani mark beside each line. */
export const markCellStyle: CSSProperties = { verticalAlign: 'top', padding: '7px 14px 7px 0' };
export const markImgStyle: CSSProperties = { border: 0, display: 'block', marginTop: '2px' };
export const markTextStyle: CSSProperties = {
  padding: '7px 0',
  font: `400 16px/1.55 ${SANS}`,
  color: '#3a3438',
};

/** Kiyan's quoted message or reason: a copper rule on its leading side. */
export const quoteCellStyle: CSSProperties = {
  padding: '14px 18px',
  borderLeft: '3px solid #d9b48f',
  font: `400 16px/1.6 ${SANS}`,
  color: '#3a3438',
  whiteSpace: 'pre-wrap',
};

/** Kiyan's one-time code: large and spaced, in a cream-edged box. */
export const codeCellStyle: CSSProperties = {
  padding: '20px',
  border: '1px solid #ece6df',
  borderRadius: '14px',
  font: `600 30px/1 ${SANS}`,
  color: '#1d1c20',
  letterSpacing: '8px',
};

/** The pack's frosted grey card (summary and tip cards). */
export const CARD_SURFACE: CSSProperties = {
  borderRadius: '18px',
  backgroundColor: '#e8e9eb',
  backgroundImage:
    'linear-gradient(115deg,rgba(255,255,255,0) 18%,rgba(255,255,255,.55) 24%,rgba(255,255,255,0) 34%),linear-gradient(180deg,rgba(255,255,255,.70) 0%,rgba(255,255,255,.12) 42%,rgba(255,255,255,0) 50%,rgba(255,255,255,.18) 100%),linear-gradient(160deg,#dfe1e5 0%,#ecedef 45%,#e3e2e1 100%)',
  border: '1px solid rgba(255,255,255,.85)',
  boxShadow:
    '0 0 0 1px rgba(29,28,32,.10),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.75),inset 0 0 0 1px rgba(255,255,255,.35),inset 0 -18px 30px -18px rgba(40,40,50,.20),inset 0 14px 22px -16px rgba(255,255,255,.9),0 18px 36px -20px rgba(30,28,36,.35),0 3px 8px -3px rgba(30,28,36,.12)',
};

export const cardLabelStyle: CSSProperties = {
  font: `500 13px ${SANS}`,
  color: '#6e6870',
  letterSpacing: '.01em',
};

/** The tip card's serif line; used for a document name, team or organisation. */
export const cardTextStyle: CSSProperties = {
  font: `300 20px/1.4 ${SERIF}`,
  color: '#1d1c20',
  marginTop: '4px',
  wordBreak: 'break-word',
};

/*
 * The espresso button, as strings: it is written as raw HTML so classic Outlook can get
 * its VML twin inside a conditional comment, which React cannot render.
 */
export const BUTTON_CELL_CSS =
  'border-radius:12px;background:#3b261c;background-image:linear-gradient(110deg,rgba(255,255,255,0) 20%,rgba(255,255,255,.16) 28%,rgba(255,255,255,0) 38%),radial-gradient(120% 90% at 50% -20%,rgba(255,255,255,.28) 0%,rgba(255,255,255,0) 60%),linear-gradient(180deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,.04) 46%,rgba(255,255,255,0) 52%),linear-gradient(180deg,#5c3e30 0%,#432b21 48%,#2a1912 52%,#3a2419 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -1px 0 rgba(255,214,180,.22),inset 0 -8px 14px -6px rgba(0,0,0,.45),inset 0 6px 10px -6px rgba(255,255,255,.25),0 0 0 1px rgba(36,22,15,.6),0 10px 22px -10px rgba(59,38,28,.65),0 3px 8px -3px rgba(59,38,28,.35)';
export const BUTTON_LINK_CSS = `display:inline-block;padding:13px 30px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none;letter-spacing:.02em;text-align:center;text-shadow:0 1px 1px rgba(0,0,0,.28)`;
export const BUTTON_VML_TEXT_CSS =
  'color:#ffffff;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;';
