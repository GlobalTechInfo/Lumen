import type { ReactNode } from 'react';
import { DocsBreadcrumbJsonLd } from '@/components/docs-breadcrumb';
import { DocsNav } from '@/components/docs-nav';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container docs-shell">
      <DocsBreadcrumbJsonLd />
      <DocsNav />
      <article className="docs-content">{children}</article>
    </div>
  );
}
