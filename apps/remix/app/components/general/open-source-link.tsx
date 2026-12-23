import { Trans } from '@lingui/react/macro';

import { cn } from '@documenso/ui/lib/utils';

export type OpenSourceLinkProps = {
  className?: string;
};

/**
 * The quiet "Arkani Sign · Open source" line. It opens the Open source page, which credits
 * Documenso and links to the source of the exact running version. This is how we meet the
 * AGPL-3.0 §13 duty to offer every user the source, so it belongs on every signer-facing
 * page and in the logged-in app.
 */
export const OpenSourceLink = ({ className }: OpenSourceLinkProps) => {
  return (
    <a
      href="/open-source"
      target="_blank"
      rel="noopener"
      className={cn(
        'inline-flex items-center text-xs font-medium text-muted-foreground hover:text-foreground hover:underline',
        className,
      )}
    >
      <Trans>Arkani Sign · Open source</Trans>
    </a>
  );
};

/**
 * The same line as a centred page footer, for pages that have no spot of their own for it.
 */
export const OpenSourceFooter = ({ className }: OpenSourceLinkProps) => {
  return (
    <footer className={cn('flex w-full justify-center py-4', className)}>
      <OpenSourceLink />
    </footer>
  );
};
