import { ArrowRight } from 'lucide-react';
import { VISIT_FAQS } from '../data/clinicData';

export function VisitFaqSection() {
  return (
    <section className="visit-faq-section" aria-labelledby="visit-faq-heading">
      <div className="wide-rail visit-faq-grid">
        <div className="visit-faq-intro">
          <span className="eyebrow">Before Your Visit</span>
          <h2 id="visit-faq-heading">
            Questions? We&apos;re
            <br />
            always glad to help.
          </h2>
          <p>
            Helpful details about referrals, appointment hours, and what to expect on day one in
            Belleville.
          </p>
          <a href="#book-appointment" className="text-link">
            <span>Start a conversation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="accordion-list">
          {VISIT_FAQS.map((item) => (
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
