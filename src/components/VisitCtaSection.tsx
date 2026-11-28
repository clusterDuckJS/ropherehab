import { ArrowRight, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function VisitCtaSection() {
  return (
    <section id="visit" className="visit-cta">
      <img
        src="./images/golden-hour-mobility.jpg"
        alt="Woman stretching freely in warm golden light"
        className="visit-cta-bg"
        width={1920}
        height={1280}
        loading="lazy"
      />
      <div className="visit-cta-shade" aria-hidden="true" />

      <div className="wide-rail visit-cta-inner">
        <img
          src="./images/rophe-rehab-emblem.svg"
          alt=""
          aria-hidden="true"
          className="visit-cta-icon"
          width={44}
          height={44}
        />

        <span className="eyebrow eyebrow--light">Belleville &amp; Quinte Region</span>

        <h2>
          Let&apos;s get you moving
          <br />
          comfortably again.
        </h2>

        <a href="#book-appointment" className="button button-primary">
          <span>Request an appointment</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>

        <p className="visit-cta-meta">
          <MapPin
            size={13}
            aria-hidden="true"
            style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
          />
          {CLINIC_INFO.fullAddress} • {CLINIC_INFO.hoursSummary}
        </p>
      </div>
    </section>
  );
}
