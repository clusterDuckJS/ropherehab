import { ArrowUpRight, Clock, Heart, MessageCircle, Sparkles } from 'lucide-react';

const CLINIC_VALUES = [
  { icon: Heart, text: 'No judgment' },
  { icon: MessageCircle, text: 'Real conversations' },
  { icon: Sparkles, text: 'Evidence-based care' },
  { icon: Clock, text: 'Your pace, always' },
];

export function PeopleSection() {
  return (
    <section id="people" className="team-section">
      <img
        src="./images/rophe-rehab-emblem.svg"
        alt=""
        aria-hidden="true"
        className="team-watermark"
        width={615}
        height={562}
        loading="lazy"
      />

      <div className="wide-rail team-grid">
        <div className="team-copy">
          <span className="eyebrow eyebrow--light">Good People. Thoughtful Physiotherapy.</span>

          <h2>
            Your physiotherapist.
            <br />
            Your neighbor.
            <br />
            Your recovery&apos;s biggest fan.
          </h2>

          <p className="team-copy__lead">
            We&apos;re a team of two Ontario-licensed registered physiotherapists in good standing,
            bringing 25+ years of combined clinical experience and personal care to Belleville and
            Quinte families.
          </p>

          <ul className="team-list">
            <li>
              <a href="#reviews" className="team-row-btn" style={{ textDecoration: 'none' }}>
                <div>
                  <strong>John Joy, Registered Physiotherapist</strong>
                  <span>Manual therapy, Gunn IMS / dry needling &amp; complex recovery</span>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="#insurance" className="team-row-btn" style={{ textDecoration: 'none' }}>
                <div>
                  <strong>Ontario-Licensed Clinical Team</strong>
                  <span>WSIB electronic report submissions &amp; direct insurance billing</span>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>
          </ul>

          <ul className="team-values" aria-label="Care principles">
            {CLINIC_VALUES.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="team-media">
          <div className="team-image-frame">
            <img
              src="./images/diverse-patients-smiling.jpg"
              alt="Smiling community members standing together outdoors after active recovery"
              width={1254}
              height={837}
              loading="lazy"
            />
            <div className="team-tag">A little more personal.</div>
          </div>
          <p className="team-caption">Friendly faces. Serving Quinte since 2009.</p>
        </div>
      </div>
    </section>
  );
}
