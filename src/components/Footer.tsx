import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2>Rophe Rehab — Belleville Physiotherapy</h2>
            <p>
              Compassionate, one-on-one physiotherapy serving Belleville and the Quinte region
              since {CLINIC_INFO.establishedYear}. Over 25 years of combined clinical experience
              treating individuals—not just injuries.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>{CLINIC_INFO.fullAddress}</strong>
            </p>
          </div>

          <div>
            <h3>Quick Navigation</h3>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#services">Six Core Services</a>
              </li>
              <li>
                <a href="#techniques">Therapeutic Modalities</a>
              </li>
              <li>
                <a href="#about">Our Care Process</a>
              </li>
              <li>
                <a href="#reviews">Patient Reviews</a>
              </li>
              <li>
                <a href="#book-appointment">Book Appointment</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Clinic Contact</h3>
            <ul className="footer-links">
              <li>
                Phone: <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a>
              </li>
              <li>Fax: {CLINIC_INFO.faxDisplay}</li>
              <li>
                Email: <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </li>
              <li>{CLINIC_INFO.hoursSummary}</li>
              <li>WSIB Registered &amp; Direct Billing</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} Rophe Rehab Belleville Physiotherapy Clinic. All rights reserved.
          </span>
          <span>2 Ontario-Licensed Registered Physiotherapists • Serving Quinte Since 2009</span>
        </div>
      </div>
    </footer>
  );
}
