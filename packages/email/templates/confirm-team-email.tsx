import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { formatTeamUrl } from '@documenso/lib/utils/teams';

import {
  ArkaniButton,
  ArkaniCard,
  ArkaniHeading,
  ArkaniMarkList,
  ArkaniNote,
  ArkaniStrong,
  ArkaniText,
} from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import { linkStyle } from '../template-components/arkani/arkani-styles';

export type ConfirmTeamEmailProps = {
  assetBaseUrl: string;
  baseUrl: string;
  teamName: string;
  teamUrl: string;
  token: string;
};

export const ConfirmTeamEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  baseUrl = 'https://documenso.com',
  teamName = 'Team Name',
  teamUrl = 'demo',
  token = '',
}: ConfirmTeamEmailProps) => {
  const { _ } = useLingui();

  const previewText = msg`Accept team email request for ${teamName} on Arkani Sign`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl} isDocument={false}>
      <ArkaniHeading>
        <Trans>Verify your team email address</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          <ArkaniStrong>{teamName}</ArkaniStrong> has requested to use your email address for their
          team on Arkani Sign.
        </Trans>
      </ArkaniText>

      <ArkaniCard>{formatTeamUrl(teamUrl, baseUrl)}</ArkaniCard>

      <ArkaniText>
        <Trans>
          By accepting this request, you will be granting <ArkaniStrong>{teamName}</ArkaniStrong>{' '}
          access to:
        </Trans>
      </ArkaniText>

      <ArkaniMarkList
        assetBaseUrl={assetBaseUrl}
        items={[
          <Trans key="view">View all documents sent to and from this email address</Trans>,
          <Trans key="reply">
            Allow document recipients to reply directly to this email address
          </Trans>,
          <Trans key="send">Send documents on behalf of the team using the email address</Trans>,
        ]}
      />

      <ArkaniText>
        <Trans>
          You can revoke access at any time in your team settings on Arkani Sign{' '}
          <a href={`${baseUrl}/settings/teams`} style={linkStyle}>
            here
          </a>
          .
        </Trans>
      </ArkaniText>

      <ArkaniButton href={`${baseUrl}/team/verify/email/${token}`} label={_(msg`Accept`)} />

      <ArkaniNote>
        <Trans>Link expires in 1 hour.</Trans>
      </ArkaniNote>
    </ArkaniEmailLayout>
  );
};

export default ConfirmTeamEmailTemplate;
