import { useEffect, useRef, useState } from 'react';
import { Calendar, Mail, MapPin, Menu, Phone, Printer, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Techniques', href: '#techniques' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const mainNavRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const syncStickyHeight = () => {
      const target = mainNavRef.current ?? headerRef.current;
      if (!target) return;
      const height = Math.ceil(target.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--sticky-header-height', `${height}px`);
    };

    syncStickyHeight();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncStickyHeight())
        : null;

    if (observer && mainNavRef.current) {
      observer.observe(mainNavRef.current);
    }

    const mediaQuery = window.matchMedia('(min-width: 901px)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      observer?.disconnect();
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Top Contact & Location Utility Bar (scrolls naturally to keep sticky nav compact) */}
      <div className="utility-bar" role="region" aria-label="Clinic contact and address">
        <div className="container utility-bar__inner">
          <div className="utility-bar__group">
            <a href={CLINIC_INFO.phoneHref} className="utility-bar__link">
              <Phone size={14} aria-hidden="true" />
              <span>Phone: {CLINIC_INFO.phoneDisplay}</span>
            </a>
            <span className="utility-bar__link">
              <Printer size={14} aria-hidden="true" />
              <span>Fax: {CLINIC_INFO.faxDisplay}</span>
            </span>
            <a href={`mailto:${CLINIC_INFO.email}`} className="utility-bar__link">
              <Mail size={14} aria-hidden="true" />
              <span>{CLINIC_INFO.email}</span>
            </a>
          </div>

          <a
            href={CLINIC_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="utility-bar__link"
          >
            <MapPin size={14} aria-hidden="true" />
            <span>{CLINIC_INFO.fullAddress}</span>
          </a>
        </div>
      </div>

      <header ref={headerRef} className="site-header">
        {/* Main Navigation Bar */}
        <div ref={mainNavRef} className="container main-nav__inner">
          <a href="#home" className="brand-link" aria-label="Rophe Rehab Belleville Physiotherapy Home">
            <img
              src="./images/rophe-rehab-logo.svg"
              alt="Rophe Rehab Belleville Physiotherapy"
              className="brand-logo"
              width={160}
              height={111}
            />
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href="#book-appointment" className="btn-pill btn-pill--primary header-cta-desktop">
              <Calendar size={16} aria-hidden="true" />
              <span>Book Appointment</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            <div className="container">
              <nav aria-label="Mobile">
                <ul>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} onClick={() => setMobileOpen(false)}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href="#book-appointment"
                className="btn-pill btn-pill--primary"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                <Calendar size={16} aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
