import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = PATIENT_REVIEWS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PATIENT_REVIEWS.length) % PATIENT_REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PATIENT_REVIEWS.length);
  };

  return (
    <section id="reviews" className="reviews-section section-space">
      <div className="review-rail">
        <span className="eyebrow">Kind Words</span>

        <div
          className="review-stars"
          role="img"
          aria-label={`${activeReview.rating} out of 5 stars`}
        >
          {Array.from({ length: activeReview.rating }).map((_, idx) => (
            <Star
              key={idx}
              size={17}
              fill="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="review-quote-wrap">
          <div className="review-quote-mark" aria-hidden="true">
            &ldquo;
          </div>
          <span className="review-headline-note">{activeReview.headline}</span>
          <blockquote className="review-blockquote">
            &ldquo;{activeReview.quote}&rdquo;
          </blockquote>
        </div>

        <div className="review-attribution">
          <span className="review-avatar" aria-hidden="true">
            {activeReview.initial}
          </span>
          <div className="review-author-text">
            <strong>{activeReview.patientName}</strong>
            <span>{activeReview.visitContext}</span>
          </div>
        </div>

        <div className="review-controls">
          <button
            type="button"
            className="review-nav-btn"
            aria-label="Previous patient review"
            onClick={handlePrev}
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>

          <div className="review-dots" role="group" aria-label="Choose patient review">
            {PATIENT_REVIEWS.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                className="review-dot"
                aria-label={`View review by ${review.patientName}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="review-nav-btn"
            aria-label="Next patient review"
            onClick={handleNext}
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>

        <p className="review-disclaimer">
          Verified patient testimonials from Belleville &amp; Quinte physiotherapy visits.
        </p>
      </div>
    </section>
  );
}
