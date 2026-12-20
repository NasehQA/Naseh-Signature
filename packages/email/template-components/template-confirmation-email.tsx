import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniButton, ArkaniFootnote, ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export type TemplateConfirmationEmailProps = {
  confirmationLink: string;
  assetBaseUrl: string;
};

export const TemplateConfirmationEmail = ({ confirmationLink }: TemplateConfirmationEmailProps) => {
  const { _ } = useLingui();

  return (
    <>
      <ArkaniHeading>
        <Trans>Welcome to Arkani Sign</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          Before you get started, please confirm your email address by clicking the button below:
        </Trans>
      </ArkaniText>

      <ArkaniButton href={confirmationLink} label={_(msg`Confirm email`)} />

      <ArkaniFootnote>
        <Trans>
          You can also copy and paste this link into your browser: {confirmationLink} (link expires
          in 1 hour)
        </Trans>
      </ArkaniFootnote>
    </>
  );
};
