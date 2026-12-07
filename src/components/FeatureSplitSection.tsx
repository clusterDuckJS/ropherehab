import { ArrowUpRight } from 'lucide-react';

export function FeatureSplitSection() {
  return (
    <section id="smile-options" className="smile-options wide-rail" aria-label="Featured pathways">
      <div className="smile-options-grid">
        <a href="#techniques" className="feature-window">
          <img
            src="./images/wrist-manual-therapy.jpg"
            alt="Gentle hands-on wrist and soft tissue therapy"
            width={1920}
            height={1280}
            loading="lazy"
          />
          <div className="feature-shade" aria-hidden="true" />

          <span className="feature-top">A gentle touch. Evidence-based techniques.</span>

          <div className="feature-bottom">
            <div>
              <h3>
                Your recovery.
                <br />
                Your way.
              </h3>
              <p>Discover 10 therapeutic modalities</p>
            </div>
            <span className="feature-circle" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </a>

        <a href="#book-appointment" className="feature-window">
          <img
            src="./images/sunrise-family-mobility.jpg"
            alt="Father carrying daughter across a sunlit field representing comfortable, active movement"
            width={1920}
            height={1128}
            loading="lazy"
          />
          <div className="feature-shade" aria-hidden="true" />

          <span className="feature-top">New here? You&apos;re in good company.</span>

          <div className="feature-bottom">
            <div>
              <h3>
                Come as you are.
                <br />
                Move with comfort.
              </h3>
              <p>Morning &amp; evening appointments</p>
            </div>
            <span className="feature-circle" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
