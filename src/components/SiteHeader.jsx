import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Media', to: '/#media' },
  { label: 'AI: What is it really?', to: '/articles' },
  { label: 'Contact', to: '/#contact' },
];

function isCurrent(to, pathname, hash) {
  if (to === '/articles') return pathname.startsWith('/articles');
  if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
  return false;
}

export default function SiteHeader() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const buttonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    const background = document.querySelectorAll('main, .site-footer');
    background.forEach((node) => {
      if (isMobileMenuOpen) node.setAttribute('inert', '');
      else node.removeAttribute('inert');
    });
    return () => {
      document.body.style.overflow = '';
      background.forEach((node) => node.removeAttribute('inert'));
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen, closeMenu]);

  const onLogoClick = (event) => {
    closeMenu();
    if (location.pathname === '/' && location.hash === '') {
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const renderLinks = (className) =>
    LINKS.map((item) => (
      <Link
        key={`${className}-${item.to}`}
        to={item.to}
        className={className}
        aria-current={isCurrent(item.to, location.pathname, location.hash) ? 'page' : undefined}
        onClick={closeMenu}
      >
        {item.label}
      </Link>
    ));

  return (
    <>
      <header className={`header ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="header-inner">
          <Link to="/" className="logo" aria-label="Monica Odysseos, home" onClick={onLogoClick}>
            MO<span className="logo-dot" aria-hidden="true">.</span>
          </Link>
          <nav className="nav-links desktop-nav" aria-label="Primary">
            {renderLinks('nav-link')}
          </nav>
          <button
            ref={buttonRef}
            type="button"
            className="mobile-menu-btn"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <div
        className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        inert={!isMobileMenuOpen}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav id="mobile-nav" className="mobile-nav-links" aria-label="Mobile">
          {renderLinks('mobile-nav-link')}
        </nav>
      </div>
    </>
  );
}
