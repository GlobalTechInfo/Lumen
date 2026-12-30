import type { Metadata } from 'next';

export const SITE_NAME = 'Lumen';
export const SITE_TAGLINE = 'Offline-first screen time';
export const SITE_TITLE = 'Lumen — Offline-first screen time for Android';
export const SITE_DESCRIPTION =
  'Lumen is a private screen-time companion for Android. No account, no cloud, no telemetry — your usage data never leaves your phone.';
export const SITE_KEYWORDS: string[] = [
  'Lumen',
  'screen time',
  'Android',
  'offline-first',
  'privacy',
  'digital wellbeing',
  'app limits',
  'focus',
];

export const DEFAULT_SITE_URL = 'https://getlumen.surge.sh';

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw !== undefined && raw.length > 0) {
    try {
      return new URL(raw.includes('://') ? raw : `https://${raw}`);
    } catch {
      return new URL(DEFAULT_SITE_URL);
    }
  }
  return new URL(DEFAULT_SITE_URL);
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: { 'en-US': path } },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE_TITLE }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: ['/og.png'],
    },
  };
}

/** Version of the Android app currently served by the download button. */
export const APP_VERSION = '1.0.1';
export const APP_RELEASE_TAG = `v${APP_VERSION}`;
export const APP_RELEASE_DATE = '2026-12-05';
export const APP_PACKAGE = 'com.lumen.app';
export const APP_MIN_ANDROID = 'Android 10 (API 29)+';

/** Asset name attached to the GitHub release the fetch script downloads. */
export function expectedAssetName(version: string = APP_VERSION): string {
  return `Lumen-${version}.apk`;
}

/** Metadata for the current release APK (kept in sync by scripts/fetch-apk.mjs output). */
export const APK_SIZE_BYTES = 3350704;
export const APK_SHA256 = 'fef7ebe8776d552114592749de2e30f566cd0d7a56213ba9543ed59fe9cefeb5';
export const APK_HREF = '/downloads/lumen-latest.apk';
export const APK_DOWNLOAD_NAME = expectedAssetName();

export const GITHUB_REPO_URL = 'https://github.com/GlobalTechInfo/Lumen';
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_URL = `${GITHUB_REPO_URL}/releases/latest`;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const units: readonly string[] = ['KB', 'MB', 'GB'];
  let value = bytes;
  let unitIndex = -1;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const unit = units[unitIndex] ?? 'KB';
  return `${value.toFixed(2).replace(/\.?0+$/, '')} ${unit}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Features', href: '/#features' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Download', href: '/download/' },
];

export interface DocsPage {
  slug: string;
  title: string;
  description: string;
}

export const DOCS_PAGES: readonly DocsPage[] = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    description: 'Install Lumen, grant usage access, and set your first gentle goal.',
  },
  {
    slug: 'features',
    title: 'Features',
    description: 'Track, Protect, and Focus — everything Lumen can do on one phone.',
  },
  {
    slug: 'watch',
    title: 'Watch linking',
    description: 'Pair two phones by QR code and sync screen-time reports, end-to-end encrypted.',
  },
  {
    slug: 'export-and-backup',
    title: 'Export & backup',
    description: 'PIN-encrypted archives, plain JSON backups, restore, and declutter.',
  },
  {
    slug: 'privacy-and-permissions',
    title: 'Privacy & permissions',
    description: 'What Lumen collects (spoiler: nothing leaves), and why each permission exists.',
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting & FAQ',
    description: 'Usage access not counting, pairing hiccups, install problems, and fixes.',
  },
  {
    slug: 'changelog',
    title: 'Changelog',
    description: 'Release notes for every Lumen version.',
  },
];

export function docsHref(slug: string): string {
  return `/docs/${slug}/`;
}
