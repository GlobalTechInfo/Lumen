import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyChecksum } from '@/components/copy-checksum';
import { DownloadButton } from '@/components/download-button';
import { Icon } from '@/components/icons';
import {
  APP_MIN_ANDROID,
  APP_PACKAGE,
  APP_RELEASE_DATE,
  APP_RELEASE_TAG,
  APP_VERSION,
  APK_DOWNLOAD_NAME,
  APK_SHA256,
  APK_SIZE_BYTES,
  GITHUB_RELEASES_URL,
  formatBytes,
  pageMetadata,
} from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Download',
  description: `Download Lumen ${APP_VERSION} APK directly. ${formatBytes(APK_SIZE_BYTES)}, signed, for ${APP_MIN_ANDROID}. No account, no store middleman.`,
  path: '/download/',
});

const INSTALL_STEPS: readonly { title: string; body: string }[] = [
  {
    title: 'Download the APK',
    body: `Tap the button below. Your browser saves ${APK_DOWNLOAD_NAME} (${formatBytes(APK_SIZE_BYTES)}) — that is the complete app, signed and ready to install.`,
  },
  {
    title: 'Allow installs for your browser',
    body: 'Android asks once, the first time you install an APK from a browser or file manager. Allow “install via unknown apps” for the app you downloaded with, then come back.',
  },
  {
    title: 'Install Lumen',
    body: 'Open the downloaded file and tap Install. If Play Protect shows a warning for sideloaded apps, review the details and choose “Install anyway” — you can verify the file first with the SHA-256 checksum below.',
  },
  {
    title: 'Grant usage access',
    body: 'Open Lumen and follow its prompt to Android’s usage-access settings, then allow Lumen. Optional permissions (notifications, nearby devices, camera) can be granted later, only when you use those features.',
  },
];

export default function DownloadPage() {
  return (
    <div className="container" style={{ paddingTop: 52 }}>
      <div className="section-head">
        <p className="kicker">Download</p>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', margin: '0 0 14px', lineHeight: 1.12 }}>
          Lumen {APP_VERSION} for Android
        </h1>
        <p>
          Direct from this site — the button downloads the signed release APK itself, no GitHub
          detour, no account, no store. {APP_MIN_ANDROID}, works fully offline.
        </p>
      </div>

      <section className="panel release-card" aria-label="Latest release">
        <div>
          <DownloadButton
            label={`Download Lumen-${APP_VERSION}.apk · ${formatBytes(APK_SIZE_BYTES)}`}
          />
        </div>
        <dl className="release-meta">
          <div>
            <dt>Version</dt>
            <dd>
              {APP_VERSION} ({APP_RELEASE_TAG})
            </dd>
          </div>
          <div>
            <dt>Published</dt>
            <dd>{APP_RELEASE_DATE}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{formatBytes(APK_SIZE_BYTES)}</dd>
          </div>
          <div>
            <dt>Package</dt>
            <dd className="mono">{APP_PACKAGE}</dd>
          </div>
        </dl>
        <div>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>
            Verify your download (SHA-256)
          </h2>
          <CopyChecksum value={APK_SHA256} />
          <p style={{ margin: '12px 0 0', color: 'var(--muted)', fontSize: 14 }}>
            On a computer: <span className="inline-code">sha256sum {APK_DOWNLOAD_NAME}</span> should
            print the checksum above.
          </p>
        </div>
      </section>

      <section className="section" aria-label="How to install">
        <div className="section-head">
          <h2>Install in four steps</h2>
        </div>
        <ol className="steps" style={{ maxWidth: 760 }}>
          {INSTALL_STEPS.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-number" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="callout" style={{ maxWidth: 760, marginTop: 26 }}>
          <p>
            <strong>Usage access toggle greyed out?</strong> Android restricts special-access
            toggles for sideloaded apps. Open Settings → Apps → Lumen → the ⋮ menu →{' '}
            <strong>Allow restricted settings</strong>, then grant usage access. Details in{' '}
            <Link href="/docs/troubleshooting/">Troubleshooting</Link>.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Requirements and older versions">
        <div className="split">
          <div>
            <h2 style={{ margin: '0 0 14px', fontSize: '1.4rem' }}>Requirements</h2>
            <ul className="check-list">
              <li>
                <span className="check-ico">
                  <Icon name="check" size={18} />
                </span>
                <span>{APP_MIN_ANDROID} phones and tablets.</span>
              </li>
              <li>
                <span className="check-ico">
                  <Icon name="check" size={18} />
                </span>
                <span>{formatBytes(APK_SIZE_BYTES)} free space for the download.</span>
              </li>
              <li>
                <span className="check-ico">
                  <Icon name="check" size={18} />
                </span>
                <span>No account, no internet connection, no Google services required.</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 style={{ margin: '0 0 14px', fontSize: '1.4rem' }}>Older versions</h2>
            <p style={{ color: 'var(--muted)', margin: '0 0 16px' }}>
              Every release from v1.0.0 onward is archived on GitHub, with the same signed APKs
              served from this site’s release channel. The button above always serves the newest
              stable release.
            </p>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Browse all releases
              <Icon name="arrowUpRight" size={17} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
