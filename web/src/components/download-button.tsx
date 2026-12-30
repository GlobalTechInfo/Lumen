import { APK_DOWNLOAD_NAME, APK_HREF, APP_VERSION } from '@/lib/site';
import { Icon } from './icons';

export interface DownloadButtonProps {
  label?: string;
  small?: boolean;
  className?: string;
}

export function DownloadButton({ label, small = false, className }: DownloadButtonProps) {
  const classes = ['btn btn-primary', small ? 'btn-small' : '', className ?? '']
    .filter((part) => part.length > 0)
    .join(' ');
  return (
    <a
      href={APK_HREF}
      download={APK_DOWNLOAD_NAME}
      className={classes}
      aria-label={`Download Lumen ${APP_VERSION} APK directly`}
    >
      <Icon name="download" size={small ? 16 : 19} />
      <span className="btn-label">{label ?? 'Download APK'}</span>
    </a>
  );
}
