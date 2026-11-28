import { ArrowRight, Check, Shield } from 'lucide-react';
import { BILLING_ACCORDIONS } from '../data/clinicData';

export function InsuranceSection() {
  return (
    <section id="insurance" className="insurance-section">
      <div className="wide-rail insurance-grid">
        <div className="insurance-copy">
          <span className="eyebrow">
            <Shield size={13} aria-hidden="true" />
            Credentials &amp; Billing
          </span>

          <h2>
            Transparent care.
            <br />
            No surprises.
          </h2>

          <p>
            From electronic WSIB report submissions to direct insurance billing, our clinic makes
            administration effortless so you can focus on healing.
          </p>

          <div className="insurance-promise">
            <Check size={16} aria-hidden="true" style={{ color: 'var(--amber-deep)' }} />
            <span>2 Ontario-licensed registered physiotherapists in good standing</span>
          </div>

          <a href="#book-appointment" className="button button-primary">
            <span>Talk to our team</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="accordion-list">
          {BILLING_ACCORDIONS.map((item) => (
            <details key={item.code} className="accordion-item">
              <summary>
                <span className="accordion-q">
                  <span className="accordion-code">{item.code}</span>
                  <span>{item.question}</span>
                </span>
                <span className="accordion-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="accordion-body">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
