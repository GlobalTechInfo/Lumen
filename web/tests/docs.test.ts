import { describe, expect, it } from 'vitest';
import { DOCS_PAGES, docsHref } from '../src/lib/site';

const REQUIRED_SLUGS: readonly string[] = [
  'getting-started',
  'features',
  'watch',
  'export-and-backup',
  'privacy-and-permissions',
  'troubleshooting',
  'changelog',
];

describe('docs registry', () => {
  it('contains exactly the required guides', () => {
    expect(DOCS_PAGES.map((page) => page.slug)).toEqual(REQUIRED_SLUGS);
  });

  it('slugs are unique, lowercase, and kebab-case', () => {
    const slugs = DOCS_PAGES.map((page) => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('every page has a title and a meaningful description', () => {
    for (const page of DOCS_PAGES) {
      expect(page.title.length).toBeGreaterThan(2);
      expect(page.description.length).toBeGreaterThan(30);
    }
  });

  it('hrefs are trailing-slash docs paths (static-export friendly)', () => {
    for (const page of DOCS_PAGES) {
      expect(docsHref(page.slug)).toBe(`/docs/${page.slug}/`);
    }
    expect(docsHref('getting-started')).toBe('/docs/getting-started/');
  });
});
