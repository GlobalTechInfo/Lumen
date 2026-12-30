'use client';

import { usePathname } from 'next/navigation';
import { JsonLd } from './json-ld';
import { DOCS_PAGES, docsHref, getSiteUrl } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

function normalize(path: string): string {
  return path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;
}

export function DocsBreadcrumbJsonLd() {
  const pathname = normalize(usePathname() ?? '');
  const trail = [{ name: 'Home', path: '/' }];
  if (pathname === '/docs') {
    trail.push({ name: 'Documentation', path: '/docs/' });
  } else {
    const page = DOCS_PAGES.find((candidate) => pathname === normalize(docsHref(candidate.slug)));
    if (page === undefined) return null;
    trail.push({ name: 'Documentation', path: '/docs/' });
    trail.push({ name: page.title, path: docsHref(page.slug) });
  }
  return <JsonLd data={buildBreadcrumbJsonLd(trail, getSiteUrl().toString())} />;
}
