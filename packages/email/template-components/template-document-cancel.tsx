import { Trans } from '@lingui/react/macro';

import { ArkaniCard, ArkaniHeading, ArkaniQuote, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentCancelProps {
  inviterName: string;
  inviterEmail: string;
  documentName: string;
  assetBaseUrl: string;
  cancellationReason?: string;
}

export const TemplateDocumentCancel = ({
  inviterName,
  documentName,
  cancellationReason,
}: TemplateDocumentCancelProps) => {
  return (
    <>
      <ArkaniHeading>
        <Trans>{inviterName} has cancelled the document</Trans>
      </ArkaniHeading>

      <ArkaniCard>{documentName}</ArkaniCard>

      <ArkaniText>
        <Trans>All signatures have been voided.</Trans>{' '}
        <Trans>You don't need to sign it anymore.</Trans>
      </ArkaniText>

      {cancellationReason && (
        <ArkaniQuote>
          <Trans>Reason for cancellation: {cancellationReason}</Trans>
        </ArkaniQuote>
      )}
    </>
  );
};

export default TemplateDocumentCancel;
