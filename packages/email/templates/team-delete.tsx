import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { formatTeamUrl } from '@documenso/lib/utils/teams';

import { ArkaniCard, ArkaniHeading, ArkaniText } from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

export type TeamDeleteEmailProps = {
  assetBaseUrl: string;
  baseUrl: string;
  teamUrl: string;
};

export const TeamDeleteEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  baseUrl = 'https://documenso.com',
  teamUrl = 'demo',
}: TeamDeleteEmailProps) => {
  const { _ } = useLingui();

  const previewText = msg`A team you were a part of has been deleted`;

  const title = msg`A team you were a part of has been deleted`;

  const description = msg`The following team has been deleted. You will no longer be able to access this team and its documents`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>{_(title)}</ArkaniHeading>

      <ArkaniText>{_(description)}</ArkaniText>

      <ArkaniCard>{formatTeamUrl(teamUrl, baseUrl)}</ArkaniCard>
    </ArkaniEmailLayout>
  );
};

export default TeamDeleteEmailTemplate;
