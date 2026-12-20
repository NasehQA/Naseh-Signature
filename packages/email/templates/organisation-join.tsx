import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniCard, ArkaniHeading } from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

export type OrganisationJoinEmailProps = {
  assetBaseUrl: string;
  baseUrl: string;
  memberName: string;
  memberEmail: string;
  organisationName: string;
  organisationUrl: string;
};

export const OrganisationJoinEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  memberName = 'John Doe',
  memberEmail = 'johndoe@documenso.com',
  organisationName = 'Organisation Name',
}: OrganisationJoinEmailProps) => {
  const { _ } = useLingui();

  const previewText = msg`A member has joined your organisation on Arkani Sign`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        <Trans>A new member has joined your organisation {organisationName}</Trans>
      </ArkaniHeading>

      <ArkaniCard>{memberName || memberEmail}</ArkaniCard>
    </ArkaniEmailLayout>
  );
};

export default OrganisationJoinEmailTemplate;
