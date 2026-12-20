import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { env } from '@documenso/lib/utils/env';

import { ArkaniButton, ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateResetPasswordProps {
  userName: string;
  userEmail: string;
  assetBaseUrl: string;
}

export const TemplateResetPassword = (_props: TemplateResetPasswordProps) => {
  const { _ } = useLingui();

  const NEXT_PUBLIC_WEBAPP_URL = env('NEXT_PUBLIC_WEBAPP_URL');

  return (
    <>
      <ArkaniHeading>
        <Trans>Password updated!</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>Your password has been updated.</Trans>
      </ArkaniText>

      <ArkaniButton
        href={`${NEXT_PUBLIC_WEBAPP_URL ?? 'http://localhost:3000'}/signin`}
        label={_(msg`Sign In`)}
      />
    </>
  );
};

export default TemplateResetPassword;
