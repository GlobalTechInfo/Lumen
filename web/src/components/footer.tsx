import Link from 'next/link';
import {
  APP_RELEASE_TAG,
  APP_MIN_ANDROID,
  DOCS_PAGES,
  GITHUB_LATEST_RELEASE_URL,
  GITHUB_REPO_URL,
  SITE_NAME,
  docsHref,
} from '@/lib/site';
import { LogoMark } from './icons';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" aria-label={SITE_NAME}>
              <span className="brand-mark">
                <LogoMark />
              </span>
              {SITE_NAME}
            </div>
            <p className="footer-note">
              Offline-first screen time. No account, no cloud, no telemetry — your data never leaves
              your phone.
            </p>
          </div>
          <nav aria-label="Documentation">
            <h2 className="footer-title">Docs</h2>
            <ul className="footer-links">
              {DOCS_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link href={docsHref(page.slug)}>{page.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Project">
            <h2 className="footer-title">Project</h2>
            <ul className="footer-links">
              <li>
                <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                  Source code
                </a>
              </li>
              <li>
                <a href={GITHUB_LATEST_RELEASE_URL} target="_blank" rel="noreferrer">
                  Latest release
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_REPO_URL}/security/advisories/new`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Report a vulnerability
                </a>
              </li>
              <li>
                <Link href="/download/">All downloads</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} GlobalTechInfo · Lumen {APP_RELEASE_TAG} · MIT License
          </span>
          <span>{APP_MIN_ANDROID} · Works fully offline</span>
        </div>
      </div>
    </footer>
  );
}
