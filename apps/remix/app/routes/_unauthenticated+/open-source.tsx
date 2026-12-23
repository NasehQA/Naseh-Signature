import { Trans } from '@lingui/react/macro';

import { env } from '@documenso/lib/utils/env';

import { appMetaTags } from '~/utils/meta';

import type { Route } from './+types/open-source';

/**
 * The Open source page (AGPL-3.0 §13 source offer). Every signer-facing page and the
 * logged-in app link here through "Arkani Sign · Open source".
 *
 * The source link points at the exact commit this server runs: the Docker image bakes it in
 * as ARKANI_SOURCE_COMMIT (build arg), Railway provides RAILWAY_GIT_COMMIT_SHA. Without
 * either, the page falls back to the repository itself.
 */
export function meta() {
  return appMetaTags('Open source');
}

export function loader() {
  const commit = (env('ARKANI_SOURCE_COMMIT') || env('RAILWAY_GIT_COMMIT_SHA') || '').trim();

  return {
    commit: COMMIT_PATTERN.test(commit) ? commit : null,
  };
}

export default function OpenSourcePage({ loaderData }: Route.ComponentProps) {
  const { commit } = loaderData;

  const sourceUrl = commit ? `${SOURCE_REPO_URL}/tree/${commit}` : SOURCE_REPO_URL;
  const fileUrl = (filePath: string) =>
    `${SOURCE_REPO_URL}/blob/${commit ?? SOURCE_DEFAULT_BRANCH}/${filePath}`;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <article className="prose dark:prose-invert">
        <h1>
          <Trans>Open source</Trans>
        </h1>

        <p>
          <Trans>
            Arkani Sign is built on{' '}
            <a href={UPSTREAM_REPO_URL} target="_blank" rel="noreferrer">
              Documenso
            </a>
            , the open-source document signing platform.
          </Trans>
        </p>

        <h2>
          <Trans>Source code</Trans>
        </h2>
        <p>
          {commit ? (
            <Trans>
              The complete source code of the version running on this server is public:{' '}
              <a href={sourceUrl} target="_blank" rel="noreferrer">
                NasehQA/Naseh-Signature at commit{' '}
                <span className="font-mono">{commit.slice(0, 12)}</span>
              </a>
              .
            </Trans>
          ) : (
            <Trans>
              The complete source code of Arkani Sign is public:{' '}
              <a href={sourceUrl} target="_blank" rel="noreferrer">
                NasehQA/Naseh-Signature
              </a>
              .
            </Trans>
          )}{' '}
          <Trans>You can download it at no charge.</Trans>
        </p>

        <h2>
          <Trans>Modified version</Trans>
        </h2>
        <p>
          <Trans>
            This is a modified version of Documenso {UPSTREAM_VERSION}. ARKANI HOLDING LLC changed
            it between {MODIFIED_SINCE} and {MODIFIED_UNTIL}. Each change is listed, with its date,
            in the{' '}
            <a href={fileUrl('README.md')} target="_blank" rel="noreferrer">
              README
            </a>{' '}
            of the source code.
          </Trans>
        </p>

        <h2>
          <Trans>Copyright and licence</Trans>
        </h2>
        <p>
          <Trans>Copyright © Documenso, Inc. and contributors.</Trans>
          <br />
          <Trans>Modifications © ARKANI HOLDING LLC, 2026.</Trans>
        </p>
        <p>
          <Trans>
            Arkani Sign is free software: you can redistribute it and/or modify it under the terms
            of the{' '}
            <a href={AGPL_URL} target="_blank" rel="noreferrer">
              GNU Affero General Public License, version 3
            </a>{' '}
            (AGPL-3.0), as published by the Free Software Foundation. The copy that comes with the
            source code is in its{' '}
            <a href={fileUrl('LICENSE')} target="_blank" rel="noreferrer">
              LICENSE
            </a>{' '}
            file.
          </Trans>
        </p>
        <p>
          <Trans>
            This program is distributed in the hope that it will be useful, but WITHOUT ANY
            WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
            PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.
          </Trans>
        </p>

        <h2>
          <Trans>Third-party notices</Trans>
        </h2>
        <p>
          <Trans>
            The fonts Inter, Caveat and Noto Sans are used under the{' '}
            <a href="/fonts/OFL.txt" target="_blank" rel="noreferrer">
              SIL Open Font License, version 1.1
            </a>
            .
          </Trans>
        </p>
        <ul>
          <li>Inter: Copyright 2016-2020 The Inter Project Authors</li>
          <li>Caveat: Copyright 2014 The Caveat Project Authors</li>
          <li>Noto Sans: Copyright 2022 The Noto Project Authors</li>
          <li>
            Noto Sans SC, JP, KR: © 2014-2021 Adobe, with Reserved Font Name &lsquo;Source&rsquo;
          </li>
        </ul>
        <p>
          <Trans>
            The open-source packages Arkani Sign uses, and the licence of each, are listed in{' '}
            <a href={fileUrl('THIRD-PARTY-NOTICES.md')} target="_blank" rel="noreferrer">
              THIRD-PARTY-NOTICES.md
            </a>
            .
          </Trans>
        </p>
      </article>
    </div>
  );
}

const SOURCE_REPO_URL = 'https://github.com/NasehQA/Naseh-Signature';

/** The branch deployed to the servers; used for file links when the commit is unknown. */
const SOURCE_DEFAULT_BRANCH = 'dev';

const UPSTREAM_REPO_URL = 'https://github.com/documenso/documenso';

const UPSTREAM_VERSION = 'v2.6.1';

const AGPL_URL = 'https://www.gnu.org/licenses/agpl-3.0.html';

/** The date range of our changes. Move MODIFIED_UNTIL forward with each change to the fork. */
const MODIFIED_SINCE = '19 July 2026';
const MODIFIED_UNTIL = '20 December 2026';

const COMMIT_PATTERN = /^[0-9a-f]{7,40}$/i;
