'use client';

import { useEffect } from 'react';
import { initScrollReveal } from '@/lib/scrollReveal';

/** Starts scroll reveal once for the whole site. Renders nothing. */
export default function ScrollRevealInit() {
  useEffect(() => initScrollReveal(), []);
  return null;
}
