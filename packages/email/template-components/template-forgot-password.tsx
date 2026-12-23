import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniButton, ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export type TemplateForgotPasswordProps = {
  resetPasswordLink: string;
  assetBaseUrl: string;
};

export const TemplateForgotPassword = ({ resetPasswordLink }: TemplateForgotPasswordProps) => {
  const { _ } = useLingui();

  return (
    <>
      <ArkaniHeading>
        <Trans>Forgot your password?</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>That's okay, it happens! Click the button below to reset your password.</Trans>
      </ArkaniText>

      <ArkaniButton href={resetPasswordLink} label={_(msg`Reset Password`)} />
    </>
  );
};

export default TemplateForgotPassword;
