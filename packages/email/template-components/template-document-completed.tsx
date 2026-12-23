import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { ArkaniButton, ArkaniHeading, ArkaniText } from './arkani/arkani-blocks';

export interface TemplateDocumentCompletedProps {
  downloadLink: string;
  documentName: string;
  assetBaseUrl: string;
  customBody?: string;
}

export const TemplateDocumentCompleted = ({
  downloadLink,
  documentName,
  customBody,
}: TemplateDocumentCompletedProps) => {
  const { _ } = useLingui();

  return (
    <>
      <ArkaniHeading>
        {customBody || <Trans>“{documentName}” was signed by all signers</Trans>}
      </ArkaniHeading>

      <ArkaniText>
        <Trans>Continue by downloading the document.</Trans>
      </ArkaniText>

      <ArkaniButton href={downloadLink} label={_(msg`Download`)} />
    </>
  );
};

export default TemplateDocumentCompleted;
