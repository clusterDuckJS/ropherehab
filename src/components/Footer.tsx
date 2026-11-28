import { ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wide-rail">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <img
                src="./images/rophe-rehab-emblem.svg"
                alt=""
                aria-hidden="true"
                width={38}
                height={35}
              />
              <span className="footer-brand-name" style={{ marginBottom: 0 }}>
                Rophe Rehab
              </span>
            </div>
            <p className="footer-tagline">
              One-on-one Belleville physiotherapy with 25+ years of combined clinical experience.
              Serving Quinte since {CLINIC_INFO.establishedYear}.
            </p>
          </div>

          <div>
            <h2>Your Care</h2>
            <ul className="footer-links">
              <li>
                <a href="#services">Six Core Pillars</a>
              </li>
              <li>
                <a href="#techniques">10 Therapeutic Modalities</a>
              </li>
              <li>
                <a href="#about">Care Process</a>
              </li>
              <li>
                <a href="#insurance">WSIB &amp; Direct Billing</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Your Clinic</h3>
            <ul className="footer-links">
              <li>
                <a href="#people">Our Physiotherapists</a>
              </li>
              <li>
                <a href="#reviews">Patient Kind Words</a>
              </li>
              <li>
                <a href={CLINIC_INFO.phoneHref}>Call {CLINIC_INFO.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Come Say Hello</h3>
            <ul className="footer-links" style={{ marginBottom: '18px' }}>
              <li>{CLINIC_INFO.addressLine1}</li>
              <li>{CLINIC_INFO.addressCityLine}</li>
              <li>Fax: {CLINIC_INFO.faxDisplay}</li>
            </ul>
            <a
              href="#book-appointment"
              className="button"
              style={{
                backgroundColor: 'var(--honey)',
                color: 'var(--espresso)',
                padding: '12px 18px',
                minHeight: '42px',
              }}
            >
              <span>Let&apos;s plan your visit</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} Rophe Rehab Belleville Physiotherapy Clinic. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <span>2 Ontario-Licensed Physiotherapists</span>
            <a href="#home">
              Back to top <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline' }} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
