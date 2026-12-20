import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import {
  ArkaniButton,
  ArkaniCard,
  ArkaniHeading,
  ArkaniNote,
  ArkaniText,
} from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import { footerLinkStyle } from '../template-components/arkani/arkani-styles';

export type OrganisationInviteEmailProps = {
  assetBaseUrl: string;
  baseUrl: string;
  senderName: string;
  organisationName: string;
  token: string;
};

export const OrganisationInviteEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  baseUrl = 'https://documenso.com',
  senderName = 'John Doe',
  organisationName = 'Organisation Name',
  token = '',
}: OrganisationInviteEmailProps) => {
  const { _ } = useLingui();

  const previewText = msg`Accept invitation to join an organisation on Arkani Sign`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        <Trans>Join {organisationName} on Arkani Sign</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>You have been invited to join the following organisation</Trans>
      </ArkaniText>

      <ArkaniCard>{organisationName}</ArkaniCard>

      <ArkaniText>
        <Trans>by {senderName}</Trans>
      </ArkaniText>

      <ArkaniButton href={`${baseUrl}/organisation/invite/${token}`} label={_(msg`Accept`)} />

      <ArkaniNote>
        <a href={`${baseUrl}/organisation/decline/${token}`} style={footerLinkStyle}>
          <Trans>Decline</Trans>
        </a>
      </ArkaniNote>
    </ArkaniEmailLayout>
  );
};

export default OrganisationInviteEmailTemplate;
