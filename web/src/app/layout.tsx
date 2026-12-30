import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JsonLd } from '@/components/json-ld';
import {
  APP_MIN_ANDROID,
  APP_VERSION,
  APK_SIZE_BYTES,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  formatBytes,
  getSiteUrl,
} from '@/lib/site';
import './globals.css';

function buildJsonLd(url: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    url,
    description: SITE_DESCRIPTION,
    applicationCategory: 'Lifestyle',
    operatingSystem: `Android, ${APP_MIN_ANDROID}`,
    softwareVersion: APP_VERSION,
    fileSize: formatBytes(APK_SIZE_BYTES),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    license: 'https://opensource.org/licenses/MIT',
    featureList: [
      'Daily screen time with goal ring and pickup count',
      'Weekly/monthly reports, per-app breakdowns, 7×24 heatmap',
      'Per-app daily limits with mindful extensions',
      'Encrypted peer-to-peer Watch linking by QR code',
      'PIN-encrypted export archives and JSON backups',
    ],
  };
}

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  authors: [{ name: 'GlobalTechInfo' }],
  creator: 'GlobalTechInfo',
  publisher: 'GlobalTechInfo',
  alternates: { canonical: '/', languages: { 'en-US': '/' } },
  icons: { apple: '/apple-touch-icon.png' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070a13' },
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={buildJsonLd(getSiteUrl().toString())} />
      </body>
    </html>
  );
}
