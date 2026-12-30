import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Export & backup',
  description:
    'Move Lumen history between phones with a PIN-encrypted archive (PBKDF2 + AES-GCM), or take a plain JSON backup with the system file picker.',
  path: '/docs/export-and-backup/',
});

export default function ExportPage() {
  return (
    <>
      <h1>Export &amp; backup</h1>
      <p className="lead">
        Your history is yours to move. Lumen offers two explicit, user-initiated ways to take it
        with you — and nothing leaves the phone any other way.
      </p>

      <h2>PIN-encrypted archive (for another phone)</h2>
      <p>
        The sealed archive is how long-distance Watch reports move between phones that will never
        share a network:
      </p>
      <ol>
        <li>
          On the sending phone, export the archive and set a <strong>PIN</strong>. The file is
          sealed with PBKDF2-derived keys and AES-GCM encryption.
        </li>
        <li>
          Move the file to the other phone however you like (chat attachment, USB, cloud drive of
          your choice).
        </li>
        <li>
          On the receiving phone, import the archive and enter the <strong>same PIN</strong> to
          unseal it.
        </li>
      </ol>
      <p>
        Choose a PIN you can share privately with the recipient but would not post anywhere — the
        PIN is the only key, and Lumen keeps no copy of it.
      </p>

      <h2>Plain JSON backup</h2>
      <p>
        For your own records and restores, Lumen can write a readable <strong>JSON backup</strong>{' '}
        to Downloads through the Android system file picker, and restore from one later. It is plain
        text on purpose: you can inspect it, keep it in a password manager’s attachment, or diff two
        backups to see what changed. Keep in mind anyone with the file can read it — it is a backup,
        not a vault.
      </p>

      <h2>Restore</h2>
      <ul>
        <li>
          Fresh install? Install Lumen, open <strong>Settings → Backup</strong>, and restore the
          JSON file with the file picker.
        </li>
        <li>
          Moving phones? Send the PIN archive ahead, install Lumen on the new phone, and import —
          then re-pair Watch if you use it.
        </li>
        <li>
          Restoring merges into the local database on-device; nothing is uploaded during the
          process.
        </li>
      </ul>

      <h2>Declutter</h2>
      <p>
        Once a week Lumen surfaces <strong>installed-but-unused apps</strong> in a Declutter review,
        with one-tap uninstall through the system app-info screen. Fewer forgotten apps, fewer
        surprises in your per-app reports.
      </p>
    </>
  );
}
