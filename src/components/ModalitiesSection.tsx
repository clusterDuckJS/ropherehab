import { useId, useMemo, useState } from 'react';
import {
  THERAPEUTIC_MODALITIES,
  type ModalityCategory,
} from '../data/clinicData';

const CATEGORIES: ModalityCategory[] = [
  'All',
  'Manual & Needling',
  'Exercise & Posture',
  'Electro & Bracing',
];

export function ModalitiesSection() {
  const [activeCategory, setActiveCategory] = useState<ModalityCategory>('All');
  const [query, setQuery] = useState('');
  const searchInputId = useId();

  const filteredModalities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return THERAPEUTIC_MODALITIES.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="techniques" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">10 Therapeutic Modalities</span>
          <h2>Evidence-Based Hands-On Techniques &amp; Clinical Modalities</h2>
          <p>
            Your physiotherapist selects and combines proven manual therapies, precision dry
            needling, therapeutic modalities, and monitored exercise programs for your specific
            condition.
          </p>
        </div>

        <search>
          <form
            className="modalities-controls"
            onSubmit={(event) => event.preventDefault()}
            aria-label="Filter therapeutic modalities"
          >
            <div className="filter-pills" role="group" aria-label="Modality categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="filter-pill"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category === 'All' ? `All Modalities (${THERAPEUTIC_MODALITIES.length})` : category}
                </button>
              ))}
            </div>

            <div className="modality-search">
              <label htmlFor={searchInputId} className="visually-hidden">
                Filter modalities by keyword
              </label>
              <input
                id={searchInputId}
                type="search"
                name="modality-filter"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search (e.g. Gunn IMS, McKenzie)..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
              />
            </div>
          </form>
        </search>

        {filteredModalities.length === 0 ? (
          <div className="modality-card modality-card--taupe" role="status">
            <p>
              No modalities matched <strong>&ldquo;{query}&rdquo;</strong>.{' '}
              <button
                type="button"
                className="pillar-card__action"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
              >
                Reset filters
              </button>
            </p>
          </div>
        ) : (
          <ul className="modalities-grid">
            {filteredModalities.map((modality) => (
              <li
                key={modality.id}
                className={`modality-card modality-card--${modality.tone}`}
              >
                <div className="modality-card__top">
                  <h3>{modality.name}</h3>
                  <span className="modality-badge">{modality.category}</span>
                </div>
                <p>{modality.description}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
