import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { formatTeamUrl } from '@documenso/lib/utils/teams';

import {
  ArkaniCard,
  ArkaniHeading,
  ArkaniStrong,
  ArkaniText,
} from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

export type TeamEmailRemovedTemplateProps = {
  assetBaseUrl: string;
  baseUrl: string;
  teamEmail: string;
  teamName: string;
  teamUrl: string;
};

export const TeamEmailRemovedTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  baseUrl = 'https://documenso.com',
  teamEmail = 'example@documenso.com',
  teamName = 'Team Name',
  teamUrl = 'demo',
}: TeamEmailRemovedTemplateProps) => {
  const { _ } = useLingui();

  const previewText = msg`Team email removed for ${teamName} on Arkani Sign`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        <Trans>Team email removed</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          The team email <ArkaniStrong>{teamEmail}</ArkaniStrong> has been removed from the
          following team
        </Trans>
      </ArkaniText>

      <ArkaniCard>{formatTeamUrl(teamUrl, baseUrl)}</ArkaniCard>
    </ArkaniEmailLayout>
  );
};

export default TeamEmailRemovedTemplate;
