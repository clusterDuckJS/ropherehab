import { ArrowRight, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { HERO_TRUST_BADGES } from '../data/clinicData';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-card">
          <div className="hero-content">
            <span className="section-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Belleville &amp; Quinte Physiotherapy
            </span>

            <h1>Discover Your Path to Recovery at Rophe Rehab</h1>

            <p className="hero-lead">
              Compassionate, one-on-one Belleville physiotherapy with over 25 years of combined
              clinical experience. We treat individuals, not just injuries, to restore mobility and
              build lifelong wellness.
            </p>

            <ul className="trust-pills" aria-label="Clinic highlights">
              {HERO_TRUST_BADGES.map((badge) => (
                <li key={badge} className="trust-pill">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>

            <div className="hero-ctas">
              <a href="#book-appointment" className="btn-pill btn-pill--primary">
                <Calendar size={17} aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
              <a href="#services" className="btn-pill btn-pill--secondary">
                <span>Explore 6 Core Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-media__frame">
              <img
                src="./images/shoulder-physiotherapy-care.jpg"
                alt="Registered physiotherapist performing a one-on-one shoulder mobility assessment"
                width={1920}
                height={1280}
                fetchPriority="high"
                loading="eager"
              />
            </div>

            <div className="hero-media__caption">
              <div>
                <strong>One-on-One Registered Care</strong>
                <span>2 Ontario-licensed physiotherapists • Direct billing</span>
              </div>
              <span className="modality-badge">Since 2009</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
