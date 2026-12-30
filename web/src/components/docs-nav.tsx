'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DOCS_PAGES, docsHref } from '@/lib/site';

function normalize(path: string): string {
  return path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;
}

export function DocsNav() {
  const pathname = normalize(usePathname() ?? '');
  return (
    <nav className="docs-nav" aria-label="Documentation">
      <p className="docs-nav-title">Documentation</p>
      <Link href="/docs/" aria-current={pathname === '/docs' ? 'page' : undefined}>
        Overview
      </Link>
      {DOCS_PAGES.map((page) => {
        const href = docsHref(page.slug);
        return (
          <Link
            key={page.slug}
            href={href}
            aria-current={pathname === normalize(href) ? 'page' : undefined}
          >
            {page.title}
          </Link>
        );
      })}
    </nav>
  );
}
