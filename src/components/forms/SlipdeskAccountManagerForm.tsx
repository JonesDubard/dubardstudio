'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';

const TECH_OPTIONS = [
  'Yes, I have both a laptop and reliable internet.',
  'I have a laptop, but internet is unreliable.',
  'I only have a smartphone.',
] as const;

const TIME_OPTIONS = [
  'Less than 5 hours',
  '5 - 10 hours',
  '10 - 20 hours',
  '20+ hours',
] as const;

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function SlipdeskAccountManagerForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);

    const payload: Record<string, string> = {
      'form-name': 'slipdesk-account-manager',
    };
    fd.forEach((value, key) => {
      if (typeof value === 'string') payload[key] = value;
    });

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(payload),
      });
      if (!res.ok) throw new Error(`Submit failed (${res.status})`);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again, or use the contact page.');
    }
  }

  if (status === 'success') {
    return (
      <p className="careers-status careers-status--ok" role="status" aria-live="polite">
        Thanks — we received your application. Only shortlisted candidates will be contacted.
      </p>
    );
  }

  return (
    <form
      className="careers-form"
      name="slipdesk-account-manager"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate={false}
    >
      <input type="hidden" name="form-name" value="slipdesk-account-manager" />
      <p className="visually-hidden">
        <label>
          Do not fill this out:{' '}
          <input
            type="text"
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            style={{ display: 'none' }}
          />
        </label>
      </p>

      <label>
        <span>Full Name</span>
        <input type="text" name="full-name" autoComplete="name" required aria-required="true" />
      </label>

      <label>
        <span>Email Address</span>
        <input type="email" name="email" autoComplete="email" required aria-required="true" />
      </label>

      <label>
        <span>WhatsApp Number</span>
        <input
          type="tel"
          name="whatsapp"
          autoComplete="tel"
          required
          aria-required="true"
          placeholder="+231 77 000 0000"
        />
      </label>

      <label>
        <span>University, course, and year/level</span>
        <input
          type="text"
          name="university-details"
          required
          aria-required="true"
          placeholder="University of Liberia, Accounting, Junior"
        />
      </label>

      <fieldset>
        <legend>Do you have your own laptop and reliable internet access to work daily?</legend>
        <div className="careers-radios" role="radiogroup" aria-required="true">
          {TECH_OPTIONS.map(option => (
            <label key={option} className="careers-radio">
              <input type="radio" name="tech-readiness" value={option} required />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>How many hours per week can you realistically dedicate?</legend>
        <div className="careers-radios" role="radiogroup" aria-required="true">
          {TIME_OPTIONS.map(option => (
            <label key={option} className="careers-radio">
              <input type="radio" name="time-commitment" value={option} required />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        <span>
          Imagine you are talking to the owner of a 50-person construction company in Monrovia who
          currently uses Excel for payroll. In 2-3 sentences, how would you convince them to switch
          to SlipDesk?
        </span>
        <textarea name="sales-scenario" rows={5} required aria-required="true" />
      </label>

      <label>
        <span>Why do you want to be a SlipDesk Account Manager, and what makes you a good fit?</span>
        <textarea name="motivation" rows={4} required aria-required="true" />
      </label>

      <label className="careers-consent">
        <input type="checkbox" name="consent" value="yes" required aria-required="true" />
        <span>
          I agree to Dubard Studio contacting me about this application.{' '}
          <Link href="/privacy/">Privacy</Link>
        </span>
      </label>

      <div className="careers-form-actions">
        <button type="submit" className="careers-btn careers-btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting…' : 'Submit application'}
        </button>
      </div>

      <div aria-live="polite">
        {status === 'error' ? (
          <p className="careers-status careers-status--err" role="alert">
            {errorMessage}{' '}
            <Link href="/contact/">Contact page</Link>
          </p>
        ) : null}
      </div>
    </form>
  );
}
