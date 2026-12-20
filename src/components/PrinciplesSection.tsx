import React, { useState } from 'react';
import { PROFILE_CONFIG, type PrincipleItem } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { ChevronDownIcon, CloseIcon, CompassIcon, LayersIcon, ShieldCheckIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './PrinciplesSection.css';

function renderPrincipleIcon(id: PrincipleItem['id']) {
  switch (id) {
    case 'problem-solving':
      return <CompassIcon size={20} />;
    case 'maintainability':
      return <LayersIcon size={20} />;
    case 'reliability':
    default:
      return <ShieldCheckIcon size={20} />;
  }
}

export const PrinciplesSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(
    PROFILE_CONFIG.principles[0]?.id ?? null,
  );
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  const selectedIndex = PROFILE_CONFIG.principles.findIndex((p) => p.id === selectedId);
  const selectedPrinciple =
    selectedIndex >= 0 ? PROFILE_CONFIG.principles[selectedIndex] : null;
  const isExpanded = Boolean(selectedPrinciple);

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="how-i-think" className="section" aria-labelledby="principles-heading">
      <div className="container">
        <SectionHeader
          number="02"
          eyebrow="Engineering Mindset"
          headingId="principles-heading"
          title={
            <>
              How I <span className="editorial-serif">Think</span>
            </>
          }
          subtitle="Three foundational habits that shape how I diagnose issues, organize backend logic, and support live software."
        />

        <div ref={ref} className={`thinking-wrapper reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="thinking-grid">
            {PROFILE_CONFIG.principles.map((principle, index) => {
              const isSelected = selectedId === principle.id;

              return (
                <article
                  key={principle.id}
                  className={`surface-card thinking-card ${isSelected ? 'is-selected' : ''}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') {
                      setSelectedId(principle.id);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="thinking-card__trigger"
                    aria-expanded={isSelected}
                    aria-controls="thinking-shared-panel"
                    onClick={() => handleSelect(principle.id)}
                  >
                    <div className="thinking-card__top">
                      <span className="thinking-card__icon">
                        {renderPrincipleIcon(principle.id)}
                      </span>
                      <span className="thinking-card__index">0{index + 1}</span>
                    </div>

                    <div className="thinking-card__body">
                      <h3 className="thinking-card__title">{principle.title}</h3>
                      <p className="thinking-card__summary">{principle.summary}</p>
                    </div>

                    <div className="thinking-card__footer">
                      <span>{isSelected ? 'Selected example' : 'View practical example'}</span>
                      <ChevronDownIcon
                        size={16}
                        className={`thinking-card__chevron ${isSelected ? 'is-rotated' : ''}`}
                      />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Shared Detail Panel */}
          <div
            id="thinking-shared-panel"
            className={`thinking-panel-collapse ${isExpanded ? 'is-open' : ''}`}
            aria-hidden={!isExpanded}
          >
            <div className="thinking-panel-collapse__inner">
              {selectedPrinciple && (
                <div
                  key={selectedPrinciple.id}
                  className="surface-card thinking-panel"
                  role="region"
                  aria-live="polite"
                  aria-label={`${selectedPrinciple.title} practical example`}
                >
                  <div className="thinking-panel__header">
                    <div className="thinking-panel__title-group">
                      <span className="thinking-panel__eyebrow">
                        0{selectedIndex + 1} · {selectedPrinciple.title}
                      </span>
                      <h4 className="thinking-panel__label">{selectedPrinciple.exampleLabel}</h4>
                    </div>

                    <button
                      type="button"
                      className="btn btn--ghost btn--sm thinking-panel__close"
                      onClick={() => setSelectedId(null)}
                      aria-label="Collapse practical example"
                    >
                      <CloseIcon size={15} />
                      <span>Collapse</span>
                    </button>
                  </div>

                  <p className="thinking-panel__detail">{selectedPrinciple.exampleDetail}</p>

                  <div className="thinking-panel__takeaway-row">
                    <span className="thinking-panel__takeaway-tag">Key takeaway</span>
                    <p className="thinking-panel__takeaway">{selectedPrinciple.takeaway}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
