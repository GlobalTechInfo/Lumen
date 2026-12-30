import { afterEach, describe, expect, it } from 'vitest';
import {
  APP_RELEASE_TAG,
  APP_VERSION,
  APK_DOWNLOAD_NAME,
  APK_HREF,
  APK_SHA256,
  APK_SIZE_BYTES,
  DEFAULT_SITE_URL,
  NAV_ITEMS,
  expectedAssetName,
  formatBytes,
  getSiteUrl,
  pageMetadata,
} from '../src/lib/site';

describe('release constants', () => {
  it('version is strict semver and tag matches', () => {
    expect(APP_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
    expect(APP_RELEASE_TAG).toBe(`v${APP_VERSION}`);
  });

  it('download href is the direct static APK path', () => {
    expect(APK_HREF).toBe('/downloads/lumen-latest.apk');
    expect(APK_HREF.startsWith('/downloads/')).toBe(true);
  });

  it('asset name derives from the version', () => {
    expect(APK_DOWNLOAD_NAME).toBe(expectedAssetName());
    expect(APK_DOWNLOAD_NAME).toBe(`Lumen-${APP_VERSION}.apk`);
  });

  it('sha256 is 64 lowercase hex chars and size is plausible', () => {
    expect(APK_SHA256).toMatch(/^[0-9a-f]{64}$/);
    expect(APK_SIZE_BYTES).toBeGreaterThan(1024 * 1024);
    expect(APK_SIZE_BYTES).toBeLessThan(100 * 1024 * 1024);
  });

  it('nav points at features, docs, and download routes', () => {
    const hrefs = NAV_ITEMS.map((item) => item.href);
    expect(hrefs).toContain('/docs/');
    expect(hrefs).toContain('/download/');
    expect(hrefs).toContain('/#features');
  });
});

describe('formatBytes', () => {
  it('formats bytes exactly', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1023)).toBe('1023 B');
  });

  it('formats kibibytes and mebibytes without trailing zeros', () => {
    expect(formatBytes(1024)).toBe('1 KB');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(1048576)).toBe('1 MB');
  });

  it('formats the release APK size', () => {
    expect(formatBytes(APK_SIZE_BYTES)).toBe('3.2 MB');
  });

  it('rejects invalid inputs', () => {
    expect(formatBytes(-1)).toBe('—');
    expect(formatBytes(Number.NaN)).toBe('—');
    expect(formatBytes(Number.POSITIVE_INFINITY)).toBe('—');
  });
});

describe('pageMetadata', () => {
  it('builds canonical and social metadata', () => {
    const meta = pageMetadata({ title: 'Download', description: 'Get Lumen.', path: '/download/' });
    expect(meta.title).toBe('Download');
    expect(meta.description).toBe('Get Lumen.');
    expect(meta.alternates).toEqual({
      canonical: '/download/',
      languages: { 'en-US': '/download/' },
    });
    const og = meta.openGraph;
    if (og === undefined || og === null || Array.isArray(og)) throw new Error('openGraph missing');
    expect(og.url).toBe('/download/');
    expect(og.images).toEqual([
      { url: '/og.png', width: 1200, height: 630, alt: expect.stringContaining('Lumen') },
    ]);
  });
});

describe('getSiteUrl', () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = original;
    }
  });

  it('falls back to the default when unset or blank', () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getSiteUrl().toString()).toBe(`${DEFAULT_SITE_URL}/`);
    process.env.NEXT_PUBLIC_SITE_URL = '   ';
    expect(getSiteUrl().toString()).toBe(`${DEFAULT_SITE_URL}/`);
  });

  it('prepends https:// when the value has no scheme', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'getlumen.surge.sh';
    expect(getSiteUrl().toString()).toBe('https://getlumen.surge.sh/');
  });

  it('keeps an explicit scheme and trims whitespace', () => {
    process.env.NEXT_PUBLIC_SITE_URL = '  http://example.com  ';
    expect(getSiteUrl().toString()).toBe('http://example.com/');
  });

  it('falls back instead of throwing on an invalid url', () => {
    process.env.NEXT_PUBLIC_SITE_URL = '://not a url';
    expect(getSiteUrl().toString()).toBe(`${DEFAULT_SITE_URL}/`);
  });
});
