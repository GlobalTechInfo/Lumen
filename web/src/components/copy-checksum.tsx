'use client';

import { useState } from 'react';
import { Icon } from './icons';

type CopyStatus = 'idle' | 'copied' | 'failed';

export function CopyChecksum({ value }: { value: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <span className="checksum-row">
      <span className="checksum-value">{value}</span>
      <button type="button" className="btn btn-ghost btn-small" onClick={copy}>
        <Icon name="copy" size={15} />
        Copy SHA-256
      </button>
      <span role="status" aria-live="polite">
        {status === 'copied'
          ? 'Copied!'
          : status === 'failed'
            ? 'Copy failed — select the text manually'
            : ''}
      </span>
    </span>
  );
}
