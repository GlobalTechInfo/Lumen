import Link from 'next/link';
import { APP_RELEASE_TAG, NAV_ITEMS, SITE_NAME } from '@/lib/site';
import { DownloadButton } from './download-button';
import { LogoMark } from './icons';

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          <span className="brand-mark">
            <LogoMark />
          </span>
          {SITE_NAME}
          <span className="brand-version">{APP_RELEASE_TAG}</span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <span className="header-cta">
            <DownloadButton small label="Download" />
          </span>
        </nav>
      </div>
    </header>
  );
}
