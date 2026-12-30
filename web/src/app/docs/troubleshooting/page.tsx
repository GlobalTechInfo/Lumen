import type { Metadata } from 'next';
import Link from 'next/link';
import { docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Troubleshooting & FAQ',
  description:
    'Fixes for Lumen: screen time not counting, restricted settings, install blocks, Watch pairing problems, missing notifications, and sync delays.',
  path: docsHref('troubleshooting'),
});

const ITEMS: readonly { q: string; fixes: readonly string[] }[] = [
  {
    q: 'Screen time shows zero (or old numbers)',
    fixes: [
      'Usage access is the only essential permission. Re-check Settings → Apps → Special app access → Usage access → Lumen is allowed.',
      'Numbers refresh as Android records new usage — after granting access, use the phone for a few minutes and reopen Lumen.',
      'Some manufacturers aggressively clean up background stats. Exempt Lumen from battery optimization (Settings → Apps → Lumen → Battery → Unrestricted) so daily summaries stay current.',
    ],
  },
  {
    q: 'The usage-access toggle is greyed out',
    fixes: [
      'Android restricts special-access toggles for sideloaded apps. Open Settings → Apps → Lumen, tap the ⋮ menu, and choose Allow restricted settings.',
      'Then enable usage access as usual. If the menu entry is missing, update Android System WebView / Google Play services prompts, or reinstall the APK from this site and try again.',
    ],
  },
  {
    q: 'Android blocks the APK install',
    fixes: [
      'Allow “install via unknown apps” for the browser or file manager you downloaded with (Settings → Apps → Special app access → Install unknown apps).',
      'Compare the SHA-256 on the download page before installing anyway if Play Protect warns you.',
      'Make sure you downloaded Lumen-*.apk itself, not an HTML error page — the file should be a few megabytes.',
    ],
  },
  {
    q: 'Watch won’t pair or sync',
    fixes: [
      'Both phones must be on the same Wi-Fi network for pairing and auto-sync. Guest networks with client isolation can block discovery — try the main network.',
      'Grant Nearby devices permission on both phones, then retry. Enter the link code manually if the camera scan struggles in low light.',
      'Sync also runs on a 15-minute background cycle; if reports look stale, open Watch on both phones while they are on the same network.',
      'For phones that never share a network, use the PIN-encrypted archive instead — see Export & backup.',
    ],
  },
  {
    q: 'Goal nudges or knocks don’t arrive',
    fixes: [
      'Notifications permission must be granted (Android 13+ asks on first use). Check Settings → Apps → Lumen → Notifications is on.',
      'If three-dot menus hide channel settings, open the app’s notification channels and confirm Goals/Watch alerts are enabled.',
      'Battery optimization set to Restricted can delay background alerts — set Lumen battery to Unrestricted on aggressive OEM builds.',
    ],
  },
  {
    q: 'I lost my phone / got a new one',
    fixes: [
      'Lumen has no cloud backup by design, so history only survives if you exported it. With a JSON backup or PIN archive, install Lumen on the new phone and restore.',
      'Without an export, your on-device history went with the old phone — the new install starts fresh, which is exactly the trade-off of no-account privacy.',
      'Going forward, export a backup after the first week and keep it somewhere you control.',
    ],
  },
];

export default function TroubleshootingPage() {
  return (
    <>
      <h1>Troubleshooting &amp; FAQ</h1>
      <p className="lead">
        Most Lumen hiccups are Android permission quirks, not app bugs. Work through the matching
        section — and remember, a weird day is still just a day. It happens.
      </p>
      {ITEMS.map((item) => (
        <section key={item.q}>
          <h2>{item.q}</h2>
          <ul>
            {item.fixes.map((fix) => (
              <li key={fix}>{fix}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Still stuck?</h2>
      <p>
        Open an issue on{' '}
        <a href="https://github.com/GlobalTechInfo/Lumen/issues" target="_blank" rel="noreferrer">
          GitHub
        </a>{' '}
        with your Android version, Lumen version, and what you tapped — never your PIN, link codes,
        or exported archives. For security problems, use a{' '}
        <a
          href="https://github.com/GlobalTechInfo/Lumen/security/advisories/new"
          target="_blank"
          rel="noreferrer"
        >
          private security advisory
        </a>{' '}
        instead. Background first: <Link href={docsHref('getting-started')}>Getting started</Link>{' '}
        and <Link href={docsHref('privacy-and-permissions')}>Privacy &amp; permissions</Link>.
      </p>
    </>
  );
}
