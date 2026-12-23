import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import type { OrganisationType } from '@prisma/client';
import { RecipientRole } from '@prisma/client';
import { match } from 'ts-pattern';

import { RECIPIENT_ROLES_DESCRIPTION } from '@documenso/lib/constants/recipient-roles';

import {
  ArkaniButton,
  ArkaniCard,
  ArkaniHeading,
  ArkaniQuote,
  ArkaniText,
} from './arkani/arkani-blocks';
import { TemplateCustomMessageBody } from './template-custom-message-body';

export interface TemplateDocumentInviteProps {
  inviterName: string;
  inviterEmail: string;
  documentName: string;
  signDocumentLink: string;
  assetBaseUrl: string;
  role: RecipientRole;
  selfSigner: boolean;
  teamName?: string;
  includeSenderDetails?: boolean;
  organisationType?: OrganisationType;
  /** The sender's own message, quoted above the button. */
  customBody?: string;
}

export const TemplateDocumentInvite = ({
  inviterName,
  documentName,
  signDocumentLink,
  role,
  selfSigner,
  customBody,
}: TemplateDocumentInviteProps) => {
  const { _ } = useLingui();

  const { actionVerb } = RECIPIENT_ROLES_DESCRIPTION[role];
  const action = _(actionVerb).toLowerCase();

  const buttonLabel = match(role)
    .with(RecipientRole.SIGNER, () => _(msg`View Document to sign`))
    .with(RecipientRole.VIEWER, () => _(msg`View Document`))
    .with(RecipientRole.APPROVER, () => _(msg`View Document to approve`))
    .with(RecipientRole.CC, () => '')
    .with(RecipientRole.ASSISTANT, () => _(msg`View Document to assist`))
    .exhaustive();

  return (
    <>
      <ArkaniHeading>
        {selfSigner ? (
          <Trans>Please {action} your document</Trans>
        ) : (
          <Trans>
            {inviterName} has invited you to {action}
          </Trans>
        )}
      </ArkaniHeading>

      <ArkaniCard>{documentName}</ArkaniCard>

      {match(role)
        .with(RecipientRole.SIGNER, () => (
          <ArkaniText>
            <Trans>Continue by signing the document.</Trans>
          </ArkaniText>
        ))
        .with(RecipientRole.VIEWER, () => (
          <ArkaniText>
            <Trans>Continue by viewing the document.</Trans>
          </ArkaniText>
        ))
        .with(RecipientRole.APPROVER, () => (
          <ArkaniText>
            <Trans>Continue by approving the document.</Trans>
          </ArkaniText>
        ))
        .with(RecipientRole.ASSISTANT, () => (
          <ArkaniText>
            <Trans>Continue by assisting with the document.</Trans>
          </ArkaniText>
        ))
        .with(RecipientRole.CC, () => null)
        .exhaustive()}

      {/* Only a message the sender actually wrote; the default "X has invited you to
          sign …" text would repeat the heading. */}
      {customBody ? (
        <ArkaniQuote>
          <TemplateCustomMessageBody text={customBody} />
        </ArkaniQuote>
      ) : null}

      <ArkaniButton href={signDocumentLink} label={buttonLabel} />
    </>
  );
};

export default TemplateDocumentInvite;
