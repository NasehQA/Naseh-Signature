import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';

import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';
import type { TemplateDocumentPendingProps } from '../template-components/template-document-pending';
import { TemplateDocumentPending } from '../template-components/template-document-pending';

export type DocumentPendingEmailTemplateProps = Partial<TemplateDocumentPendingProps>;

export const DocumentPendingEmailTemplate = ({
  documentName = 'Open Source Pledge.pdf',
  assetBaseUrl = 'http://localhost:3002',
}: DocumentPendingEmailTemplateProps) => {
  const { _ } = useLingui();

  const previewText = msg`Pending Document`;

  return (
    <ArkaniEmailLayout preview={_(previewText)} assetBaseUrl={assetBaseUrl}>
      <TemplateDocumentPending documentName={documentName} assetBaseUrl={assetBaseUrl} />
    </ArkaniEmailLayout>
  );
};

export default DocumentPendingEmailTemplate;
