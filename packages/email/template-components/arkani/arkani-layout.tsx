import type { ReactNode } from 'react';

import { Trans } from '@lingui/react/macro';

import { Body, Head, Html, Preview } from '../../components';
import { useBranding } from '../../providers/branding';
import {
  ARKANI_ASSETS,
  ARKANI_COMPANY_LINE,
  ARKANI_CONTACT_ADDRESS,
  ARKANI_SITE_URL,
  BASE_CSS,
  THEQA_CERT_URL,
  backdropStyle,
  badgeImgStyle,
  bodyStyle,
  cardStyle,
  companyLogoStyle,
  contentCellStyle,
  dividerStyle,
  footerLinkStyle,
  footerStyle,
  headerImgStyle,
  linkStyle,
  questionsStyle,
  signOffStyle,
} from './arkani-styles';

export type ArkaniEmailLayoutProps = {
  /** The hidden line inbox lists show after the subject. */
  preview: string;
  assetBaseUrl: string;
  /** Document emails carry Documenso's "sent using Documenso" attribution (AGPL). */
  isDocument?: boolean;
  children: ReactNode;
};

export const arkaniAssetUrl = (assetBaseUrl: string, path: string) =>
  new URL(path, assetBaseUrl).toString();

/**
 * The Arkani email frame (Drew's pack, 6 Dec 2026): the sky backdrop, the white card with
 * the Arkani header picture, the body, the sign-off, the "Questions?" line, then the
 * company line, Documenso's attribution and the THEQA badge under the card.
 *
 * The header picture carries the Arkani logo, so it is every email's logo. An issuing
 * company's own logo (per-document `companyLogoUrl`, or the team's branding logo) sits
 * above the heading, beside it, never instead of it.
 */
export const ArkaniEmailLayout = ({
  preview,
  assetBaseUrl,
  isDocument = true,
  children,
}: ArkaniEmailLayoutProps) => {
  const branding = useBranding();
  const asset = (path: string) => arkaniAssetUrl(assetBaseUrl, path);

  const companyLogo =
    branding.companyLogo || (branding.brandingEnabled ? branding.brandingLogo : '');

  const companyDetails =
    branding.brandingEnabled && branding.brandingCompanyDetails
      ? branding.brandingCompanyDetails.split('\n').filter((line) => line.trim() !== '')
      : [];

  const showDocumensoAttribution = isDocument && !branding.brandingHidePoweredBy;

  return (
    <Html lang="en">
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <style dangerouslySetInnerHTML={{ __html: BASE_CSS }} />
      </Head>
      <Preview>{preview}</Preview>

      <Body style={bodyStyle}>
        <table
          role="presentation"
          width="100%"
          style={backdropStyle(asset(ARKANI_ASSETS.backdrop))}
        >
          <tbody>
            <tr>
              <td align="center" style={{ padding: '36px 20px 28px' }}>
                <table role="presentation" width="600" style={cardStyle}>
                  <tbody>
                    <tr>
                      <td style={{ padding: 0 }}>
                        <img
                          src={asset(ARKANI_ASSETS.header)}
                          width="600"
                          alt="arkani"
                          style={headerImgStyle}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="ark-px" style={contentCellStyle}>
                        {companyLogo ? (
                          <img src={companyLogo} alt="" height={40} style={companyLogoStyle} />
                        ) : null}

                        {children}

                        <p style={signOffStyle}>
                          <Trans>The Arkani team</Trans>
                        </p>

                        <div style={dividerStyle} />

                        <p style={questionsStyle}>
                          <Trans>
                            Questions? Write to{' '}
                            <a href={`mailto:${ARKANI_CONTACT_ADDRESS}`} style={linkStyle}>
                              {ARKANI_CONTACT_ADDRESS}
                            </a>
                            .
                          </Trans>
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <p style={footerStyle}>
                  {showDocumensoAttribution && (
                    <>
                      <Trans>
                        This document was sent using{' '}
                        <a href="https://documen.so/mail-footer" style={footerLinkStyle}>
                          Documenso
                        </a>
                        .
                      </Trans>
                      <br />
                    </>
                  )}
                  {companyDetails.map((line, idx) => (
                    <span key={`company-${idx}`}>
                      {line}
                      <br />
                    </span>
                  ))}
                  {ARKANI_COMPANY_LINE} &nbsp;·&nbsp;{' '}
                  <a href={ARKANI_SITE_URL} style={footerLinkStyle}>
                    arkani.ai
                  </a>
                </p>

                <table
                  role="presentation"
                  align="center"
                  style={{ margin: '14px auto 0', borderCollapse: 'collapse' }}
                >
                  <tbody>
                    <tr>
                      <td align="center">
                        <a href={THEQA_CERT_URL} target="_blank" style={{ textDecoration: 'none' }}>
                          <img
                            src={asset(ARKANI_ASSETS.theqa)}
                            width="150"
                            height="44"
                            alt="Certified by THEQA"
                            style={badgeImgStyle}
                          />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </Body>
    </Html>
  );
};

export default ArkaniEmailLayout;
