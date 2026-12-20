import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import { TemplateDocumentRecipientSigned } from '../template-components/template-document-recipient-signed';

export interface DocumentRecipientSignedEmailTemplateProps {
  documentName?: string;
  recipientName?: string;
  recipientEmail?: string;
  assetBaseUrl?: string;
}

export const DocumentRecipientSignedEmailTemplate = ({
  documentName = 'Open Source Pledge.pdf',
  recipientName = 'John Doe',
  recipientEmail = 'lucas@documenso.com',
  assetBaseUrl = 'http://localhost:3002',
}: DocumentRecipientSignedEmailTemplateProps) => {
  const { _ } = useLingui();

  const recipientReference = recipientName || recipientEmail;

  const previewText = msg`${recipientReference} has signed ${documentName}`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl}>
      <TemplateDocumentRecipientSigned
        documentName={documentName}
        recipientName={recipientName}
        recipientEmail={recipientEmail}
        assetBaseUrl={assetBaseUrl}
      />
    </ArkaniEmailLayout>
  );
};

export default DocumentRecipientSignedEmailTemplate;
