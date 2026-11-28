import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <img
        src="./images/pain-management-care.jpg"
        alt="Registered physiotherapist guiding a patient through an upper-limb mobility assessment"
        className="hero-bg"
        width={1920}
        height={1280}
        fetchPriority="high"
        loading="eager"
      />
      <div className="hero-shade" aria-hidden="true" />

      <div className="wide-rail hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Belleville&apos;s Compassionate Physiotherapy
          </span>

          <h1>
            One-on-one care.
            <br />
            A stronger recovery.
          </h1>

          <p className="hero-desc">
            25+ years of combined clinical experience. A genuinely warm welcome. Good care for
            every movement in your life.
          </p>

          <div className="hero-actions">
            <a href="#book-appointment" className="button button-primary">
              <Calendar size={15} aria-hidden="true" />
              <span>Book your first visit</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>

            <a href="#people" className="text-link">
              <span>Get to know us</span>
            </a>
          </div>

          <p className="hero-micro">
            New patients welcome. WSIB registered &amp; direct billing.
          </p>
        </div>

        <a href="#services" className="hero-scroll-btn">
          <span>Care that feels different</span>
          <span className="hero-scroll-circle" aria-hidden="true">
            <ArrowDown size={15} />
          </span>
        </a>
      </div>
    </section>
  );
}
