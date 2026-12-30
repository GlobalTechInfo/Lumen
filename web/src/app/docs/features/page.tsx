import type { Metadata } from 'next';
import Link from 'next/link';
import { docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Features',
  description:
    'Lumen features: daily tracking and reports, per-app limits, focus sessions, Watch linking, exports, and achievements — all on-device.',
  path: docsHref('features'),
});

export default function FeaturesPage() {
  return (
    <>
      <h1>Features</h1>
      <p className="lead">
        Lumen is built around three quiet verbs — <strong>Track</strong>, <strong>Protect</strong>,{' '}
        <strong>Focus</strong> — plus an optional encrypted link to a second phone. Everything runs
        on-device.
      </p>

      <h2>Track</h2>
      <ul>
        <li>
          <strong>Daily screen time</strong> with a goal ring and pickup count.
        </li>
        <li>
          <strong>Weekly and monthly reports</strong> with insights, per-app breakdowns, and a 7×24
          hourly heatmap that makes patterns easy to spot.
        </li>
        <li>
          <strong>Day mood tags</strong> and first-app vows — small intentions that make the numbers
          mean something.
        </li>
        <li>
          <strong>Time-bank:</strong> minutes saved under your goal, collected weekly.
        </li>
        <li>
          <strong>Home-screen widget</strong> with today’s minutes, goal, and streak.
        </li>
      </ul>

      <h2>Protect</h2>
      <ul>
        <li>
          <strong>Per-app daily limits</strong> with gentle nudges when you are close — and mindful{' '}
          <strong>+15-minute extensions</strong>, each logged with a reason you choose.
        </li>
        <li>
          <strong>Bedtime wind-down</strong> and <strong>relaxed weekend goals</strong> so limits
          fit real life.
        </li>
        <li>
          <strong>Rest days</strong> for your streak, and an <strong>ignored-apps</strong> list for
          things that should not count.
        </li>
        <li>
          <strong>Pattern-shift alert</strong> when today’s usage runs far above your personal
          baseline — framed as a heads-up, never a scolding.
        </li>
        <li>
          <strong>Achievement badges</strong> for streaks, calm days, and focus milestones.
        </li>
      </ul>

      <h2>Focus</h2>
      <ul>
        <li>
          <strong>Timed focus sessions</strong> recorded as focus minutes in your reports.
        </li>
        <li>
          <strong>Step-away challenges:</strong> a simple no-phone countdown for right now.
        </li>
      </ul>

      <h2>Connect — Watch</h2>
      <p>
        Watch links two phones directly, encrypted end-to-end, with no account and no server. See{' '}
        <Link href={docsHref('watch')}>Watch linking</Link> for pairing steps and exactly what
        syncs.
      </p>

      <h2>Your data</h2>
      <ul>
        <li>
          <strong>Offline by architecture:</strong> Room, DataStore, and local files only.
        </li>
        <li>
          <strong>JSON backup/restore</strong> through the system file picker, plus{' '}
          <strong>PIN-encrypted archives</strong> for moving history between phones. Details in{' '}
          <Link href={docsHref('export-and-backup')}>Export &amp; backup</Link>.
        </li>
        <li>
          <strong>Declutter:</strong> a weekly look at installed-but-unused apps with one-tap
          uninstall.
        </li>
      </ul>
    </>
  );
}
