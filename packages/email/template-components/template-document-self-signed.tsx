import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { env } from '@documenso/lib/utils/env';

import { ArkaniButton, ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';
import { linkStyle } from './arkani/arkani-styles';

export interface TemplateDocumentSelfSignedProps {
  documentName: string;
  assetBaseUrl: string;
}

export const TemplateDocumentSelfSigned = ({ documentName }: TemplateDocumentSelfSignedProps) => {
  const { _ } = useLingui();

  const NEXT_PUBLIC_WEBAPP_URL = env('NEXT_PUBLIC_WEBAPP_URL');

  // Arkani Sign has no public sign-up when NEXT_PUBLIC_DISABLE_SIGNUP is set: no offer then.
  const signUpDisabled = env('NEXT_PUBLIC_DISABLE_SIGNUP') === 'true';

  const signUpUrl = `${NEXT_PUBLIC_WEBAPP_URL ?? 'http://localhost:3000'}/signup`;

  return (
    <>
      <ArkaniHeading>
        <Trans>You have signed “{documentName}”</Trans>
      </ArkaniHeading>

      {!signUpDisabled && (
        <>
          <ArkaniText>
            <Trans>
              Create a{' '}
              <a href={signUpUrl} target="_blank" rel="noreferrer" style={linkStyle}>
                free account
              </a>{' '}
              to access your signed documents at any time.
            </Trans>
          </ArkaniText>

          <ArkaniButton href={signUpUrl} label={_(msg`Create account`)} />
        </>
      )}
    </>
  );
};

export default TemplateDocumentSelfSigned;
