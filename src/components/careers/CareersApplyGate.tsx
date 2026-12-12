'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SlipdeskAccountManagerForm from '@/components/forms/SlipdeskAccountManagerForm';
import {
  careersWindowState,
  type CareersWindowState,
} from '@/lib/careersWindow';

/**
 * UX date gate only — not a security gate. Static export cannot enforce the window server-side.
 * Until hydrated, render the form so we never flash a closed state on first paint.
 */
export default function CareersApplyGate() {
  const [state, setState] = useState<CareersWindowState | null>(null);

  useEffect(() => {
    setState(careersWindowState());
  }, []);

  if (state === 'before') {
    return (
      <div className="careers-gate-notice" role="status">
        <p>Applications open December 21, 2026. Check back then.</p>
        <Link href="/contact/" className="careers-btn careers-btn-primary">
          Contact us to be notified
        </Link>
      </div>
    );
  }

  if (state === 'after') {
    return (
      <div className="careers-gate-notice" role="status">
        <p>Applications closed January 21, 2027. Follow Dubard Studio for future openings.</p>
        <Link href="/contact/" className="careers-btn careers-btn-outline">
          Contact Dubard Studio
        </Link>
      </div>
    );
  }

  // state === null (pre-hydration) or 'open'
  return <SlipdeskAccountManagerForm />;
}
