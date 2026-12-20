import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import { TemplateDocumentRejected } from '../template-components/template-document-rejected';

type DocumentRejectedEmailProps = {
  recipientName: string;
  documentName: string;
  documentUrl: string;
  rejectionReason: string;
  assetBaseUrl?: string;
};

export function DocumentRejectedEmail({
  recipientName,
  documentName,
  documentUrl,
  rejectionReason,
  assetBaseUrl = 'http://localhost:3002',
}: DocumentRejectedEmailProps) {
  const { _ } = useLingui();

  const previewText = _(msg`${recipientName} has rejected the document '${documentName}'`);

  return (
    <ArkaniEmailLayout preview={previewText} assetBaseUrl={assetBaseUrl}>
      <TemplateDocumentRejected
        recipientName={recipientName}
        documentName={documentName}
        documentUrl={documentUrl}
        rejectionReason={rejectionReason}
      />
    </ArkaniEmailLayout>
  );
}

export default DocumentRejectedEmail;
