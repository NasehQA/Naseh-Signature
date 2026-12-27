import type { ReactNode } from 'react';

import { GREETING_NAME } from '../../arkani-greeting';
import { arkaniAssetUrl } from './arkani-layout';
import {
  ARKANI_ASSETS,
  BUTTON_CELL_CSS,
  BUTTON_LINK_CSS,
  BUTTON_VML_TEXT_CSS,
  CARD_SURFACE,
  cardLabelStyle,
  cardTextStyle,
  codeCellStyle,
  footnoteStyle,
  headingStyle,
  markCellStyle,
  markImgStyle,
  markTextStyle,
  noteStyle,
  paragraphStyle,
  quoteCellStyle,
  strongStyle,
} from './arkani-styles';

type ChildrenProps = { children: ReactNode };

/**
 * The heading, then the greeting to the person the email is addressed to, so no template can
 * forget it. `greeting={false}`: the body greets them itself.
 */
export const ArkaniHeading = ({
  children,
  greeting = true,
}: ChildrenProps & { greeting?: boolean }) => (
  <>
    <h1 style={headingStyle}>{children}</h1>
    {greeting ? <p style={paragraphStyle}>{`Hi ${GREETING_NAME},`}</p> : null}
  </>
);

export const ArkaniText = ({ children }: ChildrenProps) => <p style={paragraphStyle}>{children}</p>;

export const ArkaniStrong = ({ children }: ChildrenProps) => <b style={strongStyle}>{children}</b>;

/** Small grey line, centred under a button (the pack's "The invitation expires in …"). */
export const ArkaniNote = ({ children }: ChildrenProps) => <p style={noteStyle}>{children}</p>;

/** Small grey line aligned with the text. */
export const ArkaniFootnote = ({ children }: ChildrenProps) => (
  <p style={footnoteStyle}>{children}</p>
);

/** A quoted message or reason, with a copper rule on its leading side. */
export const ArkaniQuote = ({ children }: ChildrenProps) => (
  <table role="presentation" width="100%" style={{ marginTop: '18px', borderCollapse: 'collapse' }}>
    <tbody>
      <tr>
        <td style={quoteCellStyle}>{children}</td>
      </tr>
    </tbody>
  </table>
);

/** A one-time code, large and spaced, centred. */
export const ArkaniCode = ({ code }: { code: string }) => (
  <table role="presentation" width="100%" style={{ marginTop: '22px', borderCollapse: 'separate' }}>
    <tbody>
      <tr>
        <td align="center" dir="ltr" style={codeCellStyle}>
          {code}
        </td>
      </tr>
    </tbody>
  </table>
);

/** The pack's grey card with a small label over one serif line (a document, team or URL). */
export const ArkaniCard = ({ label, children }: { label?: ReactNode; children: ReactNode }) => (
  <table role="presentation" width="100%" style={{ marginTop: '20px', borderCollapse: 'separate' }}>
    <tbody>
      <tr>
        {/* bgcolor: the solid grey where gradients do not draw (React's types lack it). */}
        <td {...{ bgcolor: '#e8e9eb' }} style={{ ...CARD_SURFACE, padding: '18px 20px' }}>
          {label ? <div style={cardLabelStyle}>{label}</div> : null}
          <div style={cardTextStyle}>{children}</div>
        </td>
      </tr>
    </tbody>
  </table>
);

/** The pack's mark list: the small Arkani mark beside each line. */
export const ArkaniMarkList = ({
  assetBaseUrl,
  items,
}: {
  assetBaseUrl: string;
  items: ReactNode[];
}) => (
  <table role="presentation" style={{ marginTop: '14px', borderCollapse: 'collapse' }}>
    <tbody>
      {items.map((item, idx) => (
        <tr key={`mark-${idx}`}>
          <td style={markCellStyle}>
            <img
              src={arkaniAssetUrl(assetBaseUrl, ARKANI_ASSETS.mark)}
              width="14"
              height="18"
              alt="•"
              style={markImgStyle}
            />
          </td>
          <td style={markTextStyle}>{item}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/** The pack's classic-Outlook button width: 9px a character plus 60, never under 150. */
const buttonWidthFor = (label: string) => Math.max(150, 60 + 9 * label.length);

/**
 * The espresso button. Classic Outlook draws the rounded VML twin; every other mail app
 * draws the gradient cell. Written as HTML because React cannot render the conditional
 * comments Outlook needs.
 */
export const ArkaniButton = ({ href, label }: { href: string; label: string }) => {
  if (!href || !label) {
    return null;
  }

  const h = escapeHtml(href);
  const l = escapeHtml(label);
  const w = buttonWidthFor(label);

  const html =
    `<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="${h}" style="height:42px;v-text-anchor:middle;width:${w}px;" arcsize="28%" stroke="f" fillcolor="#3b261c"><center style="${BUTTON_VML_TEXT_CSS}">${l}</center></v:roundrect><![endif]-->` +
    `<!--[if !mso]><!--><table role="presentation" style="border-collapse:separate"><tr><td bgcolor="#3b261c" align="center" style="${BUTTON_CELL_CSS}"><a href="${h}" style="${BUTTON_LINK_CSS}">${l}</a></td></tr></table><!--<![endif]-->`;

  return (
    <table
      role="presentation"
      width="100%"
      style={{ marginTop: '26px', borderCollapse: 'collapse' }}
    >
      <tbody>
        <tr>
          <td align="center" dangerouslySetInnerHTML={{ __html: html }} />
        </tr>
      </tbody>
    </table>
  );
};
