import { Trans } from '@lingui/react/macro';

import { ArkaniHeading, ArkaniQuote, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentDeleteProps {
  reason: string;
  documentName: string;
  assetBaseUrl: string;
}

export const TemplateDocumentDelete = ({ reason, documentName }: TemplateDocumentDeleteProps) => {
  return (
    <>
      <ArkaniHeading>
        <Trans>Your document has been deleted by an admin!</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>"{documentName}" has been deleted by an admin.</Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>
          This document can not be recovered, if you would like to dispute the reason for future
          documents please contact support.
        </Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>The reason provided for deletion is the following:</Trans>
      </ArkaniText>

      <ArkaniQuote>{reason}</ArkaniQuote>
    </>
  );
};

export default TemplateDocumentDelete;
