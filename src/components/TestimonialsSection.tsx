import { Star } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

export function TestimonialsSection() {
  return (
    <section id="reviews" className="section-pad reviews-band">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Patient Proof &amp; Reviews</span>
          <h2>Trusted by Belleville &amp; Quinte Patients Since 2009</h2>
          <p>
            Read how unhurried, one-on-one physiotherapy with Therapist John Joy and our clinical
            team helps patients resolve chronic pain and regain confidence.
          </p>
        </div>

        <div className="reviews-grid">
          {PATIENT_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div
                className="review-stars"
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <h3>{review.headline}</h3>

              <blockquote>
                <p>&ldquo;{review.quote}&rdquo;</p>
              </blockquote>

              <div className="review-author">
                <strong>{review.patientName}</strong>
                <span>{review.visitContext}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
