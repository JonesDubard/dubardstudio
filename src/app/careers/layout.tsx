import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './careers.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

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
  return <div className={inter.variable}>{children}</div>;
}
