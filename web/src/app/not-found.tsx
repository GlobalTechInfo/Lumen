import Link from 'next/link';
import { DownloadButton } from '@/components/download-button';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '72px 24px', textAlign: 'center' }}>
      <p className="kicker">404</p>
      <h1 style={{ margin: '0 0 14px', fontSize: '2.2rem' }}>That page scrolled away</h1>
      <p style={{ color: 'var(--muted)', maxWidth: '52ch', margin: '0 auto 28px' }}>
        The page you asked for does not exist here. Try the documentation, or grab the latest APK —
        it is a much better use of the next minute.
      </p>
      <p style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <DownloadButton />
        <Link href="/docs/" className="btn btn-ghost">
          Read the docs
        </Link>
      </p>
    </div>
  );
}
