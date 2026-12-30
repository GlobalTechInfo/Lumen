import type { Metadata } from 'next';
import { GITHUB_REPO_URL, docsHref, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy & permissions',
  description:
    'Lumen privacy model: everything on-device, no account, no cloud, no telemetry. Why each permission exists, and the only two ways data can leave.',
  path: docsHref('privacy-and-permissions'),
});

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy &amp; permissions</h1>
      <p className="lead">
        Lumen lives entirely on your device. Usage data is stored in a local Room database and never
        leaves the phone — except through two explicit, encrypted, consent-based paths you control.
        There is no server, no account, and no telemetry.
      </p>

      <h2>The only two ways data can leave</h2>
      <ul>
        <li>
          <strong>Watch</strong> — a direct peer-to-peer link between two phones that syncs daily
          reports over your local network, encrypted end-to-end. You pair it, and you can remove it
          at any time.
        </li>
        <li>
          <strong>Export</strong> — history you deliberately export as a PIN-encrypted archive for
          another phone, or as a plain JSON backup to Downloads.
        </li>
      </ul>
      <p>Nothing else ever leaves. No analytics beacons, no crash uploads, no ad identifiers.</p>

      <h2>Permissions, and why each exists</h2>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Permission</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Usage access</strong>
              </td>
              <td>Count screen time, pickups, and per-app usage — the core of the app.</td>
            </tr>
            <tr>
              <td>
                <strong>Notifications</strong>
              </td>
              <td>Alert you about goals, knocks, recaps, and celebrations.</td>
            </tr>
            <tr>
              <td>
                <strong>Nearby devices / Wi-Fi</strong>
              </td>
              <td>Find the linked phone on your local network for Watch sync.</td>
            </tr>
            <tr>
              <td>
                <strong>Camera</strong>
              </td>
              <td>
                Scan the pairing QR code. Optional — link codes can be entered by hand instead.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How Watch stays private</h2>
      <p>
        Pairing uses X25519/ECDH key agreement with HKDF-derived session keys and AES-GCM sealing
        over a direct local TCP connection. Reports are readable only on the two paired phones.
        Long-distance transfers use a PIN-sealed archive (PBKDF2 + AES-GCM) that only the PIN holder
        can open.
      </p>

      <h2>Open source, auditable</h2>
      <p>
        Lumen is MIT-licensed and developed in the open at{' '}
        <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
          github.com/GlobalTechInfo/Lumen
        </a>
        . The release APK served from this site is built by the project’s public release workflow
        and signed before publication; its SHA-256 checksum is listed on the{' '}
        <a href="/download/">download page</a> so you can verify your copy.
      </p>

      <h2>Reporting a security issue</h2>
      <p>
        Please do not open a public issue for security problems. Report privately through a{' '}
        <a href={`${GITHUB_REPO_URL}/security/advisories/new`} target="_blank" rel="noreferrer">
          private security advisory
        </a>{' '}
        — acknowledgment within 72 hours, with a target fix timeline.
      </p>
    </>
  );
}
