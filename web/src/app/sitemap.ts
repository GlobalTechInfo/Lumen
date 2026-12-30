import type { MetadataRoute } from 'next';
import { APP_RELEASE_DATE, DOCS_PAGES, docsHref, getSiteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date(`${APP_RELEASE_DATE}T00:00:00Z`);
  const entries: MetadataRoute.Sitemap = [
    {
      url: new URL('/', base).toString(),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: new URL('/download/', base).toString(),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: new URL('/docs/', base).toString(),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...DOCS_PAGES.map((page) => ({
      url: new URL(docsHref(page.slug), base).toString(),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
  return entries;
}
