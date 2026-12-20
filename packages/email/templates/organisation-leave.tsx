import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniCard, ArkaniHeading } from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

export type OrganisationLeaveEmailProps = {
  assetBaseUrl: string;
  baseUrl: string;
  memberName: string;
  memberEmail: string;
  organisationName: string;
  organisationUrl: string;
};

export const OrganisationLeaveEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  memberName = 'John Doe',
  memberEmail = 'johndoe@documenso.com',
  organisationName = 'Organisation Name',
}: OrganisationLeaveEmailProps) => {
  const { _ } = useLingui();

  const previewText = msg`A member has left your organisation on Arkani Sign`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        <Trans>A member has left your organisation {organisationName}</Trans>
      </ArkaniHeading>

      <ArkaniCard>{memberName || memberEmail}</ArkaniCard>
    </ArkaniEmailLayout>
  );
};

export default OrganisationLeaveEmailTemplate;
