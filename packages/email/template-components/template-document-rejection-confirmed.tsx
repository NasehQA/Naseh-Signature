import { Trans } from '@lingui/react/macro';

import { ArkaniHeading, ArkaniQuote, ArkaniStrong, ArkaniText } from './arkani/arkani-blocks';

interface TemplateDocumentRejectionConfirmedProps {
  recipientName: string;
  documentName: string;
  documentOwnerName: string;
  reason?: string;
}

export function TemplateDocumentRejectionConfirmed({
  documentName,
  documentOwnerName,
  reason,
}: TemplateDocumentRejectionConfirmedProps) {
  return (
    <>
      <ArkaniHeading>
        <Trans>Rejection Confirmed</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          This email confirms that you have rejected the document{' '}
          <ArkaniStrong>"{documentName}"</ArkaniStrong> sent by {documentOwnerName}.
        </Trans>
      </ArkaniText>

      {reason && (
        <ArkaniQuote>
          <Trans>Rejection reason: {reason}</Trans>
        </ArkaniQuote>
      )}

      <ArkaniText>
        <Trans>
          The document owner has been notified of this rejection. No further action is required from
          you at this time. The document owner may contact you with any questions regarding this
          rejection.
        </Trans>
      </ArkaniText>
    </>
  );
}
