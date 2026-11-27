import { ArrowUpRight, Check } from 'lucide-react';
import { REHAB_PILLARS } from '../data/clinicData';

interface RehabPillarsSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function RehabPillarsSection({ onSelectService }: RehabPillarsSectionProps) {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Six Core Rehabilitation Pillars</span>
          <h2>Targeted Physiotherapy Programs Tailored to Your Recovery</h2>
          <p>
            From workplace and athletic injuries to neurological, vestibular, and discreet pelvic
            health care, every program is built around your personal goals.
          </p>
        </div>

        <div className="pillars-grid">
          {REHAB_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div
                className={`pillar-card__header ${
                  pillar.headerTone === 'honey' ? 'pillar-card__header--honey' : ''
                }`}
              >
                <span className="pillar-card__num" aria-hidden="true">
                  {pillar.number}
                </span>
                <h3>{pillar.title}</h3>
              </div>

              <div className="pillar-card__body">
                <p className="pillar-card__desc">{pillar.description}</p>

                <ul className="pillar-card__list">
                  {pillar.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="pillar-card__action"
                  onClick={() => onSelectService(pillar.title)}
                >
                  <span>Request {pillar.title}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
