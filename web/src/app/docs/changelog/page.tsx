import type { Metadata } from 'next';
import { APP_RELEASE_TAG, GITHUB_RELEASES_URL, docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Changelog',
  description:
    'Lumen release notes: v1.0.1 fixes for Watch pairing, declutter uninstall, and exported report images; v1.0.0 initial release.',
  path: docsHref('changelog'),
});

export default function ChangelogPage() {
  return (
    <>
      <h1>Changelog</h1>
      <p className="lead">
        All notable changes to Lumen, newest first. The download button on this site always serves
        the latest stable release ({APP_RELEASE_TAG}); older signed APKs are archived on{' '}
        <a href={GITHUB_RELEASES_URL} target="_blank" rel="noreferrer">
          GitHub Releases
        </a>
        .
      </p>

      <h2>v1.0.1 — 2026-12-05</h2>
      <h3>Fixed</h3>
      <ul>
        <li>
          <strong>Watch pairing:</strong> QR scan and pasted link codes now connect. Identity keys
          are generated with EC (secp256r1) instead of X25519, because Android cannot rebuild X25519
          keys from their encoded form, which made every link code undecodable on the other phone.
        </li>
        <li>
          <strong>Declutter uninstall:</strong> the “Uninstall” button now opens the system app-info
          screen with the uninstall action (previously it used a non-public intent and did nothing).
        </li>
        <li>
          <strong>Exported report images:</strong> the “Top apps” section no longer overlaps the
          metrics above it, all top 5 apps are visible instead of being cut off, and the metric/app
          duration values are right-aligned so they are no longer clipped at the right edge.
        </li>
      </ul>

      <h2>v1.0.0 — 2026-06-01</h2>
      <ul>
        <li>Initial release.</li>
      </ul>
    </>
  );
}
