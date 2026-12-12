import type { Metadata } from 'next';
import './careers.css';

export const metadata: Metadata = {
  title: 'Careers — SlipDesk Account Manager | Dubard Studio',
  description:
    'Join the SlipDesk Partner Program as an Account Manager. 10% commission. Applications open December 21, 2026 – January 21, 2027.',
  openGraph: {
    title: 'Careers — SlipDesk Account Manager | Dubard Studio',
    description:
      'Join the SlipDesk Partner Program as an Account Manager. 10% commission. Applications open December 21, 2026 – January 21, 2027.',
    images: ['/brand/slipdesk-logo.png'],
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      {children}
    </>
  );
}
