import { Trans } from '@lingui/react/macro';

import { ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentRecipientSignedProps {
  documentName: string;
  recipientName: string;
  recipientEmail: string;
  assetBaseUrl: string;
}

export const TemplateDocumentRecipientSigned = ({
  documentName,
  recipientName,
  recipientEmail,
}: TemplateDocumentRecipientSignedProps) => {
  const recipientReference = recipientName || recipientEmail;

  return (
    <>
      <ArkaniHeading>
        <Trans>
          {recipientReference} has signed "{documentName}"
        </Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>{recipientReference} has completed signing the document.</Trans>
      </ArkaniText>
    </>
  );
};

export default TemplateDocumentRecipientSigned;
