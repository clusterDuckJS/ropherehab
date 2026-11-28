import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { REHAB_PILLARS, type RehabPillar } from '../data/clinicData';

interface RehabPillarsSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function RehabPillarsSection({ onSelectService }: RehabPillarsSectionProps) {
  const [activePillar, setActivePillar] = useState<RehabPillar | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePillar && !dialog.open) {
      dialog.showModal();
    } else if (!activePillar && dialog.open) {
      dialog.close();
    }
  }, [activePillar]);

  const handleBookFromModal = () => {
    if (!activePillar) return;
    const title = activePillar.title;
    setActivePillar(null);
    onSelectService(title);
  };

  return (
    <section id="services" className="section-space">
      <div className="wide-rail">
        <div className="services-grid-wrap">
          <div className="services-intro">
            <span className="eyebrow">Good Care, From The Start</span>
            <h2>
              For everyday pain.
              <br />
              And life&apos;s
              <br />
              bigger recoveries.
            </h2>
            <p>
              A workplace strain, post-surgical milestone, vertigo, or discreet pelvic floor care—we
              make physiotherapy feel personal, clear, and calm.
            </p>
            <a href="#techniques" className="text-link">
              <span>Explore 10 modalities</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="services-cards">
            {REHAB_PILLARS.map((pillar) => (
              <article key={pillar.id} className="service-card">
                <button
                  type="button"
                  className="service-card-btn"
                  onClick={() => setActivePillar(pillar)}
                >
                  <div className="offset-image">
                    <img
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      width={pillar.image.width}
                      height={pillar.image.height}
                      loading="lazy"
                    />
                    <span className="offset-image__tag" aria-hidden="true">
                      <span>Explore our care</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <div className="service-card__head">
                    <h3>{pillar.title}</h3>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </div>

                  <p className="service-card__desc">{pillar.description}</p>
                </button>

                <div className="service-card__index">{pillar.number} / Care That Connects</div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Native Accessible Modal Dialog (matches Bright Smile .service-dialog) */}
      <dialog
        ref={dialogRef}
        className="editorial-dialog"
        aria-labelledby="service-dialog-title"
        onClose={() => setActivePillar(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActivePillar(null);
        }}
      >
        {activePillar && (
          <div className="service-dialog-grid">
            <button
              type="button"
              className="dialog-close"
              aria-label="Close service details"
              onClick={() => setActivePillar(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="service-dialog-photo">
              <img
                src={activePillar.image.src}
                alt={activePillar.image.alt}
                width={activePillar.image.width}
                height={activePillar.image.height}
              />
            </div>

            <div className="service-dialog-body">
              <span className="eyebrow" style={{ marginBottom: '10px' }}>
                {activePillar.number} / Core Rehabilitation Pillar
              </span>
              <h2 id="service-dialog-title">{activePillar.title}</h2>
              <p className="body-copy" style={{ fontSize: '15px', marginBottom: '18px' }}>
                {activePillar.longDescription}
              </p>

              <ul className="dialog-tags">
                {activePillar.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <button
                type="button"
                className="button button-primary"
                onClick={handleBookFromModal}
              >
                <span>Request {activePillar.title}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
