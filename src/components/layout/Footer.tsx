import Link from 'next/link';
import BrandLogo from '@/components/brand/BrandLogo';
import { FOOTER_LINKS } from '@/lib/site';

type FooterProps = {
  email: string;
};

export default function Footer({ email }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner footer-inner-stack">
        <Link href="/" className="brand-link" aria-label="Dubard Studio home">
          <BrandLogo size="header" alt="" priority={false} />
        </Link>
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_LINKS.map(link => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="footer-meta">
          <p>© {new Date().getFullYear()} Dubard Studio</p>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </footer>
  );
}
