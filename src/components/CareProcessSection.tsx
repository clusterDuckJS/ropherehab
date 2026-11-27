import { CARE_PROCESS_STEPS } from '../data/clinicData';

export function CareProcessSection() {
  return (
    <section id="about" className="section-pad process-band">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Personalized Care Process</span>
          <h2>Three Clear Phases From Assessment to Lifelong Wellness</h2>
          <p>
            At Rophe Rehab, we treat individuals—not just injuries. Every session builds on clear
            re-examinations, targeted pain relief, and sustainable prevention.
          </p>
        </div>

        <div className="process-layout">
          <ol className="process-steps">
            {CARE_PROCESS_STEPS.map((item) => (
              <li key={item.step} className="process-step">
                <span className="process-step__badge" aria-hidden="true">
                  {item.step}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    <strong>{item.summary}</strong> {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="about-photo-card">
            <img
              src="./images/active-recovery-seniors.jpg"
              alt="Smiling older adults walking outdoors together after restoring comfortable mobility"
              width={1920}
              height={1277}
              loading="lazy"
            />
            <figcaption>
              <strong>Serving Quinte Since 2009:</strong> Over 25 years of combined clinical
              experience helping Belleville families return to pain-free living.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
