import type { Metadata } from 'next';
import Link from 'next/link';
import { DownloadButton } from '@/components/download-button';
import { docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Getting started',
  description:
    'Install Lumen from the direct APK, grant usage access, and set your first gentle goal.',
  path: docsHref('getting-started'),
});

export default function GettingStartedPage() {
  return (
    <>
      <h1>Getting started</h1>
      <p className="lead">
        Lumen installs from a single signed APK — no account, no store middleman, no internet needed
        afterwards. This guide takes you from download to your first goal in about a minute.
      </p>

      <h2>1. Download and install</h2>
      <p>
        Tap the button and your browser saves the APK. On first sideload Android asks you to allow
        installs for that browser or file manager — allow it once, open the downloaded file, and tap{' '}
        <strong>Install</strong>. The full walkthrough, requirements, and the SHA-256 checksum live
        on the <Link href="/download/">download page</Link>.
      </p>
      <p>
        <DownloadButton />
      </p>

      <h2>2. Grant usage access</h2>
      <p>
        Lumen counts screen time, pickups, and per-app usage through Android’s usage-access
        permission — the core of the app. Lumen’s first-run prompt opens the right settings screen
        for you:
      </p>
      <ol>
        <li>
          Open <strong>Settings → Apps → Special app access → Usage access</strong>.
        </li>
        <li>
          Find <strong>Lumen</strong> and turn on <strong>Allow usage tracking</strong>.
        </li>
        <li>Return to Lumen — today’s numbers start filling in right away.</li>
      </ol>
      <div className="callout">
        <p>
          <strong>Toggle greyed out?</strong> Android restricts special-access toggles for
          sideloaded apps. In <strong>Settings → Apps → Lumen</strong>, open the ⋮ menu and choose{' '}
          <strong>Allow restricted settings</strong>, then enable usage access. See{' '}
          <Link href={docsHref('troubleshooting')}>Troubleshooting</Link> for details.
        </p>
      </div>

      <h2>3. Optional permissions</h2>
      <p>Grant these only when you use the feature — Lumen explains each one in context:</p>
      <ul>
        <li>
          <strong>Notifications</strong> — goal nudges, recap reminders, knocks, and celebrations.
        </li>
        <li>
          <strong>Nearby devices / Wi-Fi</strong> — finding the linked phone for Watch sync on your
          local network.
        </li>
        <li>
          <strong>Camera</strong> — scanning a Watch pairing QR code. Link codes work without it.
        </li>
      </ul>

      <h2>4. Set a gentle goal</h2>
      <p>
        Pick a daily screen-time goal you can actually hit on a normal day — Lumen works best when
        the goal feels like a friendly target, not a test. You will see progress as a ring, pickups
        counted without commentary, and minutes saved under your goal collected into a weekly
        time-bank. Adjust anytime in Settings; relaxed weekend goals and rest days keep streaks
        honest without being harsh.
      </p>
      <p>
        Next: explore <Link href={docsHref('features')}>Features</Link>, or pair a second phone with{' '}
        <Link href={docsHref('watch')}>Watch linking</Link>.
      </p>
    </>
  );
}
