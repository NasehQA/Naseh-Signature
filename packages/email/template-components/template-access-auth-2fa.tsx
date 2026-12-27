import { Plural, Trans } from '@lingui/react/macro';

import {
  ArkaniCode,
  ArkaniFootnote,
  ArkaniHeading,
  ArkaniNote,
  ArkaniText,
} from './arkani/arkani-blocks';

export type TemplateAccessAuth2FAProps = {
  documentTitle: string;
  code: string;
  userEmail: string;
  userName: string;
  expiresInMinutes: number;
  assetBaseUrl?: string;
};

export const TemplateAccessAuth2FA = ({
  documentTitle,
  code,
  userName,
  expiresInMinutes,
}: TemplateAccessAuth2FAProps) => {
  return (
    <>
      <ArkaniHeading greeting={false}>
        <Trans>Verification Code Required</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          Hi {userName}, you need to enter a verification code to complete the document "
          {documentTitle}".
        </Trans>
      </ArkaniText>

      <ArkaniCode code={code} />

      <ArkaniNote>
        <Plural
          value={expiresInMinutes}
          one="This code will expire in # minute."
          other="This code will expire in # minutes."
        />
      </ArkaniNote>

      <ArkaniFootnote>
        <Trans>
          If you didn't request this verification code, you can safely ignore this email.
        </Trans>
      </ArkaniFootnote>
    </>
  );
};
