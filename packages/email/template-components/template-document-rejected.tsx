import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniButton, ArkaniHeading, ArkaniQuote, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentRejectedProps {
  documentName: string;
  recipientName: string;
  rejectionReason?: string;
  documentUrl: string;
}

export function TemplateDocumentRejected({
  documentName,
  recipientName: signerName,
  rejectionReason,
  documentUrl,
}: TemplateDocumentRejectedProps) {
  const { _ } = useLingui();

  return (
    <>
      <ArkaniHeading>
        <Trans>Document Rejected</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          {signerName} has rejected the document "{documentName}".
        </Trans>
      </ArkaniText>

      {rejectionReason && (
        <ArkaniQuote>
          <Trans>Reason for rejection: {rejectionReason}</Trans>
        </ArkaniQuote>
      )}

      <ArkaniText>
        <Trans>You can view the document and its status by clicking the button below.</Trans>
      </ArkaniText>

      <ArkaniButton href={documentUrl} label={_(msg`View Document`)} />
    </>
  );
}
