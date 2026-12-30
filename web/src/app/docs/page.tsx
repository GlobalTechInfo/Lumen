import type { Metadata } from 'next';
import Link from 'next/link';
import { DownloadButton } from '@/components/download-button';
import { DOCS_PAGES, docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Documentation',
  description:
    'Lumen guides: installing, features, Watch linking, exports and backups, privacy and permissions, troubleshooting, and the changelog.',
  path: '/docs/',
});

export default function DocsIndexPage() {
  return (
    <>
      <h1>Documentation</h1>
      <p className="lead">
        Everything about Lumen, written the way the app itself works: plainly, privately, and
        without judgment. Start with Getting started, or jump to a topic below.
      </p>
      <div className="docs-card-grid">
        {DOCS_PAGES.map((page) => (
          <Link key={page.slug} href={docsHref(page.slug)} className="docs-card">
            <h2>{page.title}</h2>
            <p>{page.description}</p>
          </Link>
        ))}
      </div>
      <h2>Ready to install?</h2>
      <p>
        The fastest path is the direct APK download — one file, about a minute, no account. The
        Getting started guide walks through permissions right after.
      </p>
      <p>
        <DownloadButton />
      </p>
    </>
  );
}
