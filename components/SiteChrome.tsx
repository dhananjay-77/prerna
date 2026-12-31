'use client';

import Link from 'next/link';
import { useState } from 'react';

const navigation = [
  ['/about-us', 'About'],
  ['/projects', 'Our Work'],
  ['/impact', 'Impact'],
  ['/programs', 'Programs'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="shell nav">
        <Link href="/" className="brand" onClick={closeMenu} aria-label="Prerna Foundation home">
          <img src="/images/prerna-foundation-logo.webp" alt="Prerna Foundation logo" width="168" height="52" />
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map(([href, title]) => <Link href={href} key={href}>{title}</Link>)}
          <Link className="donate" href="/donate-now">Donate now</Link>
        </nav>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="shell mobile-nav-inner">
          {navigation.map(([href, title]) => <Link href={href} key={href} onClick={closeMenu}>{title}</Link>)}
          <Link className="donate mobile-donate" href="/donate-now" onClick={closeMenu}>Donate now</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            <img src="/images/prerna-foundation-logo.webp" alt="Prerna Foundation logo" width="170" height="55" />
            <span>PRERNA FOUNDATION</span>
          </Link>
          <p>
            Resolved and Always Remembering — working for sustainable
            and inclusive community development.
          </p>
        </div>
        <div>
          <b>Explore</b>
          <p>
            <Link href="/about-us">About us</Link><br />
            <Link href="/projects">Projects</Link><br />
            <Link href="/programs">Programs</Link>
          </p>
        </div>
        <div>
          <b>Contact</b>
          <p>
            <a href="tel:+918090127111">+91 8090127111</a><br />
            <a href="mailto:foundn.prerana@gmail.com">foundn.prerana@gmail.com</a><br />
            Chhatrapati Sambhajinagar, Maharashtra
          </p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <hr />
        <small>
          © {new Date().getFullYear()} Prerna Foundation ·{' '}
          <Link href="https://dhananjay-77.vercel.app/">
            This site developed and managed by Dhananjay
          </Link>
        </small>
      </div>
    </footer>
  );
}
