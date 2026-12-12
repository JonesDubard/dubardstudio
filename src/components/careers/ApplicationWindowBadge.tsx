'use client';

import { useEffect, useState } from 'react';
import {
  careersWindowState,
  type CareersWindowState,
} from '@/lib/careersWindow';

function labelFor(state: CareersWindowState): string {
  if (state === 'before') return 'Applications open December 21, 2026';
  if (state === 'after') return 'Applications closed January 21, 2027';
  return 'Applications open until January 21, 2027';
}

/**
 * Client-only window badge. Default copy matches the open window so SSR/first paint
 * does not flash a closed state before hydration.
 */
export default function ApplicationWindowBadge() {
  const [state, setState] = useState<CareersWindowState | null>(null);

  useEffect(() => {
    setState(careersWindowState());
  }, []);

  const resolved = state ?? 'open';

  return (
    <span className="careers-window-badge" data-state={resolved}>
      {labelFor(resolved)}
    </span>
  );
}
