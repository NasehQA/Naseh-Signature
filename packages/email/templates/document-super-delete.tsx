import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import type { TemplateDocumentDeleteProps } from '../template-components/template-document-super-delete';
import { TemplateDocumentDelete } from '../template-components/template-document-super-delete';

export type DocumentDeleteEmailTemplateProps = Partial<TemplateDocumentDeleteProps>;

export const DocumentSuperDeleteEmailTemplate = ({
  documentName = 'Open Source Pledge.pdf',
  assetBaseUrl = 'http://localhost:3002',
  reason = 'Unknown',
}: DocumentDeleteEmailTemplateProps) => {
  const { _ } = useLingui();

  const previewText = msg`An admin has deleted your document "${documentName}".`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl}>
      <TemplateDocumentDelete
        reason={reason}
        documentName={documentName}
        assetBaseUrl={assetBaseUrl}
      />
    </ArkaniEmailLayout>
  );
};

export default DocumentSuperDeleteEmailTemplate;
