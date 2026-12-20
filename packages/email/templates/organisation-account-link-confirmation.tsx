import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import {
  ArkaniButton,
  ArkaniHeading,
  ArkaniNote,
  ArkaniStrong,
  ArkaniText,
} from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

type OrganisationAccountLinkConfirmationTemplateProps = {
  type: 'create' | 'link';
  confirmationLink: string;
  organisationName: string;
  assetBaseUrl: string;
};

export const OrganisationAccountLinkConfirmationTemplate = ({
  type = 'link',
  confirmationLink = '<CONFIRMATION_LINK>',
  organisationName = '<ORGANISATION_NAME>',
  assetBaseUrl = 'http://localhost:3002',
}: OrganisationAccountLinkConfirmationTemplateProps) => {
  const { _ } = useLingui();

  const previewText =
    type === 'create'
      ? msg`A request has been made to create an account for you`
      : msg`A request has been made to link your Arkani Sign account`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        {type === 'create' ? (
          <Trans>Account creation request</Trans>
        ) : (
          <Trans>Link your Arkani Sign account</Trans>
        )}
      </ArkaniHeading>

      <ArkaniText>
        {type === 'create' ? (
          <Trans>
            <ArkaniStrong>{organisationName}</ArkaniStrong> has requested to create an account on
            your behalf.
          </Trans>
        ) : (
          <Trans>
            <ArkaniStrong>{organisationName}</ArkaniStrong> has requested to link your current
            Arkani Sign account to their organisation.
          </Trans>
        )}
      </ArkaniText>

      <ArkaniButton href={confirmationLink} label={_(msg`Review request`)} />

      <ArkaniNote>
        <Trans>Link expires in 30 minutes.</Trans>
      </ArkaniNote>
    </ArkaniEmailLayout>
  );
};

export default OrganisationAccountLinkConfirmationTemplate;
