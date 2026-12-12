import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { getSettings } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';
import { OPEN_AT, CLOSE_AT } from '@/lib/careersWindow';
import SiteShell from '@/components/layout/SiteShell';
import ApplicationWindowBadge from '@/components/careers/ApplicationWindowBadge';
import CareersApplyGate from '@/components/careers/CareersApplyGate';
import './careers.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const PAGE_DESCRIPTION =
  'Join the SlipDesk Partner Program as an Account Manager. 10% commission. Applications open December 21, 2026 – January 21, 2027.';

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: 'Careers — SlipDesk Account Manager',
    description: PAGE_DESCRIPTION,
    path: '/careers/',
    ogImage: '/brand/slipdesk-logo.png',
  });
}

// Keep window constants referenced from the page module (hardcoded dates in careersWindow.ts).
void OPEN_AT;
void CLOSE_AT;

const WHY_CARDS = [
  {
    title: '10% commission',
    body: 'Earn 10% of every SlipDesk subscription you bring on. Paid on collection.',
  },
  {
    title: 'Real B2B experience',
    body: 'Work directly with Liberian business owners. No simulated leads. No scripted demo calls.',
  },
  {
    title: 'Built for students',
    body: '5–20 hours per week. Designed around Liberian university schedules.',
  },
  {
    title: 'Train with the founders',
    body: 'Get directly onboarded by the SlipDesk team. Learn payroll, sales, and account management.',
  },
] as const;

const WHO_ITEMS = [
  'Accounting, finance, or business student at a Liberian university',
  'Has own laptop and reliable internet access',
  'Comfortable speaking with business owners in person or on phone',
  'Wants to earn commission, not a fixed salary',
  'Available 5–20 hours per week',
] as const;

const STEPS = [
  {
    title: 'Apply',
    body: 'Fill the form below (about 5 minutes). Window: December 21, 2026 – January 21, 2027.',
  },
  {
    title: 'Interview',
    body: 'Shortlisted candidates get a 20-minute call.',
  },
  {
    title: 'Train & earn',
    body: 'Onboarded by the SlipDesk team, then start bringing on clients.',
  },
] as const;

const FAQS = [
  {
    q: 'Is this a salaried role?',
    a: 'No, commission-only at 10% per signed client.',
  },
  {
    q: 'Do I need my own clients already?',
    a: 'No. We train you on how to find them.',
  },
  {
    q: 'Can I do this alongside my studies?',
    a: 'Yes. Most managers work 5–20 hours per week.',
  },
  {
    q: 'Is this employment or contract?',
    a: 'Independent contractor, commission-based.',
  },
  {
    q: 'When can I apply?',
    a: 'Applications are open December 21, 2026 through January 21, 2027 (23:59 GMT).',
  },
] as const;

/**
 * SlipDesk Partner Program careers page.
 * Body is SlipDesk-branded; chrome stays Dubard via SiteShell.
 */
export default function CareersPage() {
  const settings = getSettings();

  return (
    <SiteShell tagline={settings.tagline} email={settings.email}>
      <div className={`careers-page ${inter.variable}`}>
        <header className="careers-hero" aria-labelledby="careers-heading">
          <div className="container careers-hero-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
  src="/brand/slipdesk-logo.png"
  alt="SlipDesk"
  width={320}
  height={320}
  loading="eager"
  decoding="async"
  className="careers-hero-logo"
/>
            <div>
              <span className="careers-eyebrow">SlipDesk Partner Program</span>
              <ApplicationWindowBadge />
            </div>
            <h1 id="careers-heading" className="careers-hero-title">
              Become a SlipDesk Account Manager
            </h1>
            <p className="careers-hero-lead">
              Help Liberian businesses move from Excel to modern payroll. Earn 10% commission on
              every client you bring on. Build real B2B sales experience while you finish your
              studies.
            </p>
            <p className="careers-tagline">Modern payroll for Liberian businesses.</p>
            <a href="#apply" className="careers-btn careers-btn-primary">
              Apply now
            </a>
            <p className="careers-trust">Presented by Dubard Studio</p>
          </div>
        </header>

        <section className="careers-section careers-section--mint" aria-labelledby="why-heading">
          <div className="container">
            <h2 id="why-heading" className="careers-section-title">
              Why join us
            </h2>
            <p className="careers-section-lead">
              Help us bring modern payroll to more Liberian businesses — as a commission-based
              Account Manager.
            </p>
            <ul className="careers-card-grid">
              {WHY_CARDS.map(card => (
                <li key={card.title} className="careers-card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="careers-section" aria-labelledby="who-heading">
          <div className="container">
            <h2 id="who-heading" className="careers-section-title">
              Who we&apos;re looking for
            </h2>
            <ul className="careers-checklist">
              {WHO_ITEMS.map(item => (
                <li key={item}>
                  <span className="careers-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="careers-section careers-section--pale" aria-labelledby="how-heading">
          <div className="container">
            <h2 id="how-heading" className="careers-section-title">
              How it works
            </h2>
            <ol className="careers-steps">
              {STEPS.map((step, index) => (
                <li key={step.title} className="careers-step">
                  <span className="careers-step-num">Step {index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="careers-section" aria-labelledby="faq-heading">
          <div className="container">
            <h2 id="faq-heading" className="careers-section-title">
              FAQ
            </h2>
            <div className="careers-faq">
              {FAQS.map(item => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="apply"
          className="careers-section careers-section--mint careers-apply"
          aria-labelledby="apply-heading"
        >
          <div className="container">
            <h2 id="apply-heading" className="careers-section-title">
              Apply now
            </h2>
            <p className="careers-apply-window">
              Applications open December 21, 2026 – January 21, 2027 (closes 23:59 GMT).
            </p>
            <p className="careers-apply-intro">
              Only shortlisted candidates will be contacted for an interview and training session.
            </p>
            <CareersApplyGate />
            <p className="careers-questions">
              Questions?{' '}
              <Link href="/contact/">Contact Dubard Studio</Link>
            </p>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
