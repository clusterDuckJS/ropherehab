import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Our Care', href: '#services' },
  { label: 'Our People', href: '#people' },
  { label: 'New Patients', href: '#techniques' },
  { label: 'Kind Words', href: '#reviews' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSolid(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${isSolid || mobileOpen ? 'solid' : ''}`}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="wide-rail header-row">
        <a
          href="#home"
          className="brand-link"
          aria-label="Rophe Rehab Belleville Physiotherapy Home"
        >
          <img
            src="./images/rophe-rehab-logo.svg"
            alt="Rophe Rehab Belleville Physiotherapy"
            className="brand-logo"
            width={145}
            height={100}
          />
        </a>

        <nav aria-label="Primary">
          <ul className="header-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href="#book-appointment" className="header-booking header-booking-desktop">
            <span>Book a visit</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="wide-rail">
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
              className="button button-primary"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              <span>Book a visit</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
