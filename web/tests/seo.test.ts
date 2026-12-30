import { describe, expect, it } from 'vitest';
import robots from '../src/app/robots';
import sitemap from '../src/app/sitemap';
import { DOCS_PAGES, docsHref } from '../src/lib/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '../src/lib/seo';

const BASE = 'https://getlumen.surge.sh';

describe('sitemap', () => {
  it('lists home, download, docs index, and every guide exactly once', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(`${BASE}/`);
    expect(urls).toContain(`${BASE}/download/`);
    expect(urls).toContain(`${BASE}/docs/`);
    for (const page of DOCS_PAGES) {
      expect(urls).toContain(`${BASE}${docsHref(page.slug)}`);
    }
    expect(entries.length).toBe(3 + DOCS_PAGES.length);
  });

  it('every entry has a valid priority and a Date lastModified', () => {
    for (const entry of sitemap()) {
      expect(entry.priority).toBeGreaterThan(0);
      expect(entry.priority).toBeLessThanOrEqual(1);
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });
});

describe('robots', () => {
  it('allows crawling and points at the sitemap', () => {
    const result = robots();
    expect(result.rules).toMatchObject({ userAgent: '*', allow: '/' });
    expect(result.sitemap).toBe(`${BASE}/sitemap.xml`);
  });
});

describe('buildBreadcrumbJsonLd', () => {
  it('numbers items and absolutizes urls', () => {
    const data = buildBreadcrumbJsonLd(
      [
        { name: 'Home', path: '/' },
        { name: 'Documentation', path: '/docs/' },
        { name: 'Watch linking', path: '/docs/watch/' },
      ],
      BASE,
    );
    expect(data).toMatchObject({ '@type': 'BreadcrumbList' });
    const items = (data as { itemListElement: { position: number; name: string; item: string }[] })
      .itemListElement;
    expect(items.map((item) => item.position)).toEqual([1, 2, 3]);
    expect(items[2]?.item).toBe(`${BASE}/docs/watch/`);
    expect(items[0]?.name).toBe('Home');
  });
});

describe('buildFaqJsonLd', () => {
  it('maps questions to accepted answers', () => {
    const data = buildFaqJsonLd([{ q: 'Q?', a: 'A.' }]);
    const entity = (data as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] })
      .mainEntity;
    expect(data).toMatchObject({ '@type': 'FAQPage' });
    expect(entity).toEqual([
      { '@type': 'Question', name: 'Q?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } },
    ]);
  });
});
