import type { Metadata } from 'next';
import Link from 'next/link';
import { docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Watch linking',
  description:
    'Pair two phones with Lumen Watch by QR code or link code. Encrypted end-to-end over your local network — sync, knocks, duels, and limits.',
  path: docsHref('watch'),
});

export default function WatchPage() {
  return (
    <>
      <h1>Watch linking</h1>
      <p className="lead">
        Watch is a direct, encrypted link between two phones — a parent and child, two friends,
        partners, anyone. There is no account and no server: the phones talk to each other on your
        local network.
      </p>

      <h2>Pair two phones</h2>
      <ol>
        <li>
          On the first phone, open <strong>Watch</strong> and choose to create a link. Lumen shows a
          QR code and a short link code.
        </li>
        <li>
          On the second phone, open <strong>Watch</strong> and either scan the QR code (camera
          permission) or paste/type the link code.
        </li>
        <li>
          Both phones confirm the link. From then on, daily screen-time reports sync automatically
          while both are on the same network.
        </li>
      </ol>
      <p>
        Pairing works on the same Wi-Fi network. For long-distance sharing, use the{' '}
        <Link href={docsHref('export-and-backup')}>PIN-protected export/import</Link> instead.
      </p>

      <h2>What syncs</h2>
      <ul>
        <li>
          <strong>Daily screen-time reports</strong> — auto-sync on the local network, plus a
          15-minute background sync.
        </li>
        <li>
          <strong>7-day watched history</strong> so a rough week is visible in context, not just
          today.
        </li>
        <li>
          <strong>Per-app limits on the watched phone</strong> with alert notifications when they
          are approached or passed.
        </li>
        <li>
          <strong>Knocks</strong> — a gentle encrypted message delivered as a notification to the
          linked phone.
        </li>
        <li>
          <strong>Weekly low-usage duel</strong> and mutual <strong>sync celebrations</strong> when
          both of you stay under goal.
        </li>
      </ul>

      <h2>How the encryption works</h2>
      <p>
        Pairing establishes an end-to-end encrypted channel (X25519/ECDH key agreement with HKDF
        session keys and AES-GCM sealing) over a direct local TCP connection discovered on your
        network. Reports exist in readable form only on the two phones — nothing transits a server,
        because there isn’t one.
      </p>

      <h2>Removing a link</h2>
      <p>
        Open <strong>Watch</strong> on either phone and remove the link. Both sides drop the pairing
        immediately; the other phone simply stops receiving syncs. Removing a link does not delete
        either phone’s own local history.
      </p>
      <div className="callout">
        <p>
          <strong>Pairing won’t connect?</strong> Make sure both phones are on the same Wi-Fi
          network, Lumen has nearby-devices permission, and try the link code if the camera scan is
          struggling. More in <Link href={docsHref('troubleshooting')}>Troubleshooting</Link>.
        </p>
      </div>
    </>
  );
}
