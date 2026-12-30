import Link from 'next/link';
import { DownloadButton } from '@/components/download-button';
import { Icon, type IconName } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { PhoneMockup } from '@/components/phone-mockup';
import { buildFaqJsonLd } from '@/lib/seo';
import {
  APP_MIN_ANDROID,
  APP_RELEASE_TAG,
  APK_SIZE_BYTES,
  DOCS_PAGES,
  formatBytes,
  docsHref,
} from '@/lib/site';

interface Feature {
  icon: IconName;
  tone: string;
  title: string;
  body: string;
}

const FEATURES: readonly Feature[] = [
  {
    icon: 'clock',
    tone: '',
    title: 'Track, gently',
    body: 'Daily screen time with a goal ring and pickup count, plus weekly and monthly reports with insights, per-app breakdowns, and a 7×24 hourly heatmap. Day mood tags, first-app vows, and a weekly time-bank of minutes saved under your goal.',
  },
  {
    icon: 'shield',
    tone: 'mint',
    title: 'Limits that nudge',
    body: 'Per-app daily limits with gentle nudges and mindful +15-minute extensions, logged with a reason. Bedtime wind-down, rest days for your streak, relaxed weekend goals, and a pattern-shift alert when today runs far above your baseline.',
  },
  {
    icon: 'target',
    tone: 'periwinkle',
    title: 'Focus sessions',
    body: 'Timed focus sessions recorded as focus minutes in your reports, and step-away challenges — a simple no-phone countdown when you need a breath.',
  },
  {
    icon: 'qr',
    tone: 'rose',
    title: 'Watch, together',
    body: 'Pair two phones by QR code or link code — encrypted end-to-end, no account required. Daily reports auto-sync on your local network, with gentle knocks, a weekly low-usage duel, and mutual celebrations.',
  },
  {
    icon: 'archive',
    tone: '',
    title: 'Your data stays yours',
    body: 'Everything lives on-device: Room, DataStore, local files only. Export a PIN-encrypted archive for another phone, or a plain JSON backup to Downloads. Declutter shows installed-but-unused apps weekly.',
  },
  {
    icon: 'moon',
    tone: 'periwinkle',
    title: 'Achievements, not shame',
    body: 'Badges for streaks, calm days, and focus milestones. Lumen never shames you about a hard day — failures are framed the way they should be: it happens.',
  },
];

const STEPS: readonly { title: string; body: string }[] = [
  {
    title: 'Download the APK',
    body: `One tap below gets you ${formatBytes(APK_SIZE_BYTES)} of Lumen ${APP_RELEASE_TAG}, served right from this site. No account, no store middleman.`,
  },
  {
    title: 'Allow usage access',
    body: 'Lumen needs Android usage access to count screen time and pickups. That is the only essential permission — everything else is optional and explained in the app.',
  },
  {
    title: 'Set a gentle goal',
    body: 'Pick a daily goal that feels doable, not punishing. Lumen tracks progress with a ring, celebrates streaks, and keeps every number on your phone.',
  },
];

const FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Does Lumen need an account or internet connection?',
    a: 'No. Lumen is offline-first: no account, no cloud, no telemetry. Your usage data is stored in a local database on your phone and never uploaded anywhere.',
  },
  {
    q: 'What Android versions are supported?',
    a: `${APP_MIN_ANDROID}. The download is a single signed APK (${formatBytes(APK_SIZE_BYTES)}).`,
  },
  {
    q: 'How does Watch linking stay private?',
    a: 'Two phones pair by QR code or link code and talk directly over your local network with end-to-end encryption (X25519/ECDH + HKDF + AES-GCM). There is no server in between, and you can remove a link at any time.',
  },
  {
    q: 'Can I back up or move my history?',
    a: 'Yes — export a PIN-encrypted archive (PBKDF2 + AES-GCM) for another phone, take a plain readable JSON backup to Downloads, and restore from either. See the export docs.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(FAQS)} />
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Offline-first · Android 10+</p>
            <h1>Screen time, without the shame.</h1>
            <p className="hero-lead">
              Lumen is a private screen-time companion that lives entirely on your phone. Gentle
              goals, honest reports, and per-app limits — no account, no cloud, no telemetry.
            </p>
            <div className="hero-actions">
              <DownloadButton label={`Download APK · ${formatBytes(APK_SIZE_BYTES)}`} />
              <Link href="/docs/" className="btn btn-ghost">
                Read the docs
                <Icon name="arrowRight" size={18} />
              </Link>
            </div>
            <ul className="hero-meta">
              <li>
                <span className="dot" aria-hidden="true" />
                {APP_RELEASE_TAG}
              </li>
              <li>{APP_MIN_ANDROID}</li>
              <li>No account needed</li>
              <li>MIT licensed</li>
            </ul>
          </div>
          <PhoneMockup />
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Features</p>
            <h2>Everything on-device. Nothing uploaded.</h2>
            <p>
              Lumen asks for the minimum it needs to work, and every permission has a stated
              purpose. Your history can leave the phone only through two paths you control:
              encrypted Watch sync and exports you initiate.
            </p>
          </div>
          <div className="card-grid">
            {FEATURES.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className={`feature-icon ${feature.tone}`.trim()}>
                  <Icon name={feature.icon} size={22} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel split">
            <div>
              <p className="kicker">Getting started</p>
              <h2 style={{ margin: '0 0 22px', fontSize: '1.7rem' }}>Up and running in a minute</h2>
              <ol className="steps">
                {STEPS.map((step, index) => (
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
            </div>
            <div>
              <p className="kicker">Privacy promise</p>
              <h2 style={{ margin: '0 0 22px', fontSize: '1.7rem' }}>Your data never leaves</h2>
              <ul className="check-list">
                <li>
                  <span className="check-ico">
                    <Icon name="check" size={18} />
                  </span>
                  <span>
                    <strong>On-device only.</strong> Room database, DataStore, local files — there
                    is no server to upload to.
                  </span>
                </li>
                <li>
                  <span className="check-ico">
                    <Icon name="check" size={18} />
                  </span>
                  <span>
                    <strong>Watch is end-to-end encrypted.</strong> Paired phones sync directly on
                    your local network with AES-GCM sealed reports.
                  </span>
                </li>
                <li>
                  <span className="check-ico">
                    <Icon name="check" size={18} />
                  </span>
                  <span>
                    <strong>Exports are yours to control.</strong> PIN-encrypted archives or plain
                    JSON backups, only when you ask.
                  </span>
                </li>
                <li>
                  <span className="check-ico">
                    <Icon name="check" size={18} />
                  </span>
                  <span>
                    <strong>Minimum permissions.</strong> Usage access to count, notifications to
                    nudge, nearby devices for Watch, camera only for QR pairing.
                  </span>
                </li>
              </ul>
              <p style={{ marginTop: 22 }}>
                <Link href={docsHref('privacy-and-permissions')} className="btn btn-ghost">
                  Privacy &amp; permissions
                  <Icon name="arrowRight" size={17} />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="kicker">FAQ</p>
            <h2>Quick answers</h2>
          </div>
          {FAQS.map((faq) => (
            <div className="faq-item" key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
          <p style={{ marginTop: 22 }}>
            <Link href={docsHref('troubleshooting')} className="btn btn-ghost">
              More troubleshooting
              <Icon name="arrowRight" size={17} />
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel cta-band">
            <p className="kicker">Get Lumen {APP_RELEASE_TAG}</p>
            <h2>Try kinder screen time</h2>
            <p>
              One direct APK download ({formatBytes(APK_SIZE_BYTES)}), installed in under a minute.
              No account, no cloud, no shame — just honest numbers on your own phone.
            </p>
            <DownloadButton label="Download Lumen APK" />
            <p style={{ marginTop: 18 }}>
              <Link href="/docs/">Read the documentation</Link>
              {' · '}
              {DOCS_PAGES.length} guides, from install to Watch linking.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
