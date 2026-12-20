import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniText } from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import { ARKANI_CONTACT_ADDRESS, linkStyle } from '../template-components/arkani/arkani-styles';
import type { TemplateResetPasswordProps } from '../template-components/template-reset-password';
import { TemplateResetPassword } from '../template-components/template-reset-password';

export type ResetPasswordTemplateProps = Partial<TemplateResetPasswordProps>;

export const ResetPasswordTemplate = ({
  userName = 'Lucas Smith',
  userEmail = 'lucas@documenso.com',
  assetBaseUrl = 'http://localhost:3002',
}: ResetPasswordTemplateProps) => {
  const { _ } = useLingui();

  const previewText = msg`Password Reset Successful`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <TemplateResetPassword
        userName={userName}
        userEmail={userEmail}
        assetBaseUrl={assetBaseUrl}
      />

      <ArkaniText>
        <Trans>
          Hi, {userName}{' '}
          <a href={`mailto:${userEmail}`} style={linkStyle}>
            ({userEmail})
          </a>
        </Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>
          We've changed your password as you asked. You can now sign in with your new password.
        </Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>
          Didn't request a password change? We are here to help you secure your account, just{' '}
          <a href={`mailto:${ARKANI_CONTACT_ADDRESS}`} style={linkStyle}>
            contact us
          </a>
          .
        </Trans>
      </ArkaniText>
    </ArkaniEmailLayout>
  );
};

export default ResetPasswordTemplate;
