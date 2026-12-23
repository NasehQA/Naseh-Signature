import { Trans } from '@lingui/react/macro';

import { ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentPendingProps {
  documentName: string;
  assetBaseUrl: string;
}

export const TemplateDocumentPending = ({ documentName }: TemplateDocumentPendingProps) => {
  return (
    <>
      <ArkaniHeading>
        <Trans>“{documentName}” has been signed</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>
          We're still waiting for other signers to sign this document.
          <br />
          We'll notify you as soon as it's ready.
        </Trans>
      </ArkaniText>
    </>
  );
};

export default TemplateDocumentPending;
