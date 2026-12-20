import { Trans, msg } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  ArkaniHeading,
  ArkaniMarkList,
  ArkaniQuote,
  ArkaniText,
} from '../template-components/arkani/arkani-blocks';
import { ArkaniEmailLayout } from '../template-components/arkani/arkani-layout';

export interface BulkSendCompleteEmailProps {
  userName: string;
  templateName: string;
  totalProcessed: number;
  successCount: number;
  failedCount: number;
  errors: string[];
  assetBaseUrl?: string;
}

export const BulkSendCompleteEmail = ({
  userName,
  templateName,
  totalProcessed,
  successCount,
  failedCount,
  errors,
  assetBaseUrl = 'http://localhost:3002',
}: BulkSendCompleteEmailProps) => {
  const { _ } = useLingui();

  return (
    <ArkaniEmailLayout
      preview={_(msg`Bulk send operation complete for template "${templateName}"`)}
      assetBaseUrl={assetBaseUrl}
      isDocument={false}
    >
      <ArkaniHeading>
        <Trans>Bulk send operation complete</Trans>
      </ArkaniHeading>

      <ArkaniText>
        <Trans>Hi {userName},</Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>Your bulk send operation for template "{templateName}" has completed.</Trans>
      </ArkaniText>

      <ArkaniText>
        <Trans>Summary:</Trans>
      </ArkaniText>

      <ArkaniMarkList
        assetBaseUrl={assetBaseUrl}
        items={[
          <Trans key="total">Total rows processed: {totalProcessed}</Trans>,
          <Trans key="success">Successfully created: {successCount}</Trans>,
          <Trans key="failed">Failed: {failedCount}</Trans>,
        ]}
      />

      {failedCount > 0 && (
        <>
          <ArkaniText>
            <Trans>The following errors occurred:</Trans>
          </ArkaniText>

          <ArkaniQuote>
            {errors.map((error, index) => (
              <span key={index}>
                {index > 0 && <br />}
                {error}
              </span>
            ))}
          </ArkaniQuote>
        </>
      )}

      <ArkaniText>
        <Trans>
          You can view the created documents in your dashboard under the "Documents created from
          template" section.
        </Trans>
      </ArkaniText>
    </ArkaniEmailLayout>
  );
};
