import { useMemo, useState } from 'react';
import { ArrowRight, Check, HandHeart, Sparkles } from 'lucide-react';
import {
  CARE_PROCESS_STEPS,
  THERAPEUTIC_MODALITIES,
  type ModalityCategory,
} from '../data/clinicData';

const CATEGORIES: ModalityCategory[] = [
  'All',
  'Manual & Needling',
  'Exercise & Posture',
  'Electro & Bracing',
];

const SHORT_LABELS: Record<ModalityCategory, string> = {
  All: 'All (10)',
  'Manual & Needling': 'Manual',
  'Exercise & Posture': 'Exercise',
  'Electro & Bracing': 'Electro',
};

export function CareAndModalitiesSection() {
  const [activeCategory, setActiveCategory] = useState<ModalityCategory>('All');

  const visibleModalities = useMemo(() => {
    if (activeCategory === 'All') {
      return THERAPEUTIC_MODALITIES;
    }
    return THERAPEUTIC_MODALITIES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="techniques" className="new-patients section-space">
      <div className="wide-rail">
        <div className="new-patients-grid">
          <div className="new-patients-intro">
            <span className="eyebrow">A Warm Welcome Awaits</span>
            <h2>
              New patients.
              <br />
              Clear plans.
              <br />
              Guided recovery.
            </h2>
            <p>
              Starting physiotherapy should feel good. Begin with a friendly conversation, a clear
              three-phase plan, and evidence-based modalities chosen for your goals.
            </p>
            <p className="new-patients-signoff">We&apos;re happy you found us.</p>
          </div>

          <article id="about" className="welcome-offer">
            <div className="welcome-offer__eyebrow">01 / Your Care Process</div>
            <Sparkles size={24} strokeWidth={1.5} style={{ marginBottom: '14px', color: 'var(--amber-deep)' }} aria-hidden="true" />
            <h3>
              A clear path
              <br />
              to recovery.
            </h3>
            <p className="welcome-offer__sub">Personalized three-phase care</p>

            <ul className="welcome-checks">
              {CARE_PROCESS_STEPS.map((step) => (
                <li key={step.step}>
                  <Check size={15} aria-hidden="true" />
                  <span>
                    <strong>{step.title}:</strong> {step.summary}
                  </span>
                </li>
              ))}
            </ul>

            <a href="#book-appointment" className="text-link">
              <span>Ask about your first assessment</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </article>

          <article className="welcome-offer welcome-offer--honey">
            <div className="welcome-offer__eyebrow">02 / 10 Therapeutic Modalities</div>
            <HandHeart size={24} strokeWidth={1.5} style={{ marginBottom: '14px', color: 'var(--espresso)' }} aria-hidden="true" />
            <h3>
              Evidence-based care.
              <br />
              Tailored plans.
            </h3>

            <div
              className="modality-pills"
              role="group"
              aria-label="Filter therapeutic modalities"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="modality-pill-btn"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {SHORT_LABELS[category]}
                </button>
              ))}
            </div>

            <ul className="modality-list">
              {visibleModalities.map((modality) => (
                <li key={modality.id}>
                  <strong>{modality.name}</strong>
                  <span>{modality.description}</span>
                </li>
              ))}
            </ul>

            <a href="#book-appointment" className="text-link">
              <span>Let&apos;s talk treatment options</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
