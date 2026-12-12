/** SlipDesk Partner Program application window (GMT / Liberia year-round). */

export const OPEN_AT = new Date('2026-12-21T00:00:00Z').getTime();
export const CLOSE_AT = new Date('2027-01-21T23:59:59Z').getTime();

export type CareersWindowState = 'before' | 'open' | 'after';

export function careersWindowState(now = Date.now()): CareersWindowState {
  if (now < OPEN_AT) return 'before';
  if (now > CLOSE_AT) return 'after';
  return 'open';
}
