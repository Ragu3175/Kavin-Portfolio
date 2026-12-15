import React, { useState } from 'react';
import { PROFILE_CONFIG, type PrincipleItem } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { ChevronDownIcon, CompassIcon, LayersIcon, ShieldCheckIcon } from './Icons';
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
  const [expandedId, setExpandedId] = useState<string | null>(PROFILE_CONFIG.principles[0]?.id ?? null);
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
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

        <div ref={ref} className={`principles-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {PROFILE_CONFIG.principles.map((principle, index) => {
            const isOpen = expandedId === principle.id;
            const panelId = `principle-panel-${principle.id}`;

            return (
              <article
                key={principle.id}
                className={`surface-card principle-card ${isOpen ? 'is-open' : ''}`}
                style={{ transitionDelay: `${index * 45}ms` }}
              >
                <button
                  type="button"
                  className="principle-card__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCard(principle.id)}
                >
                  <div className="principle-card__top">
                    <span className="principle-card__icon">{renderPrincipleIcon(principle.id)}</span>
                    <span className="principle-card__index">0{index + 1}</span>
                  </div>

                  <div className="principle-card__body">
                    <h3 className="principle-card__title">{principle.title}</h3>
                    <p className="principle-card__summary">{principle.summary}</p>
                  </div>

                  <div className="principle-card__toggle-row">
                    <span>{isOpen ? 'Hide practical example' : 'View practical example'}</span>
                    <ChevronDownIcon
                      size={16}
                      className={`principle-card__chevron ${isOpen ? 'is-rotated' : ''}`}
                    />
                  </div>
                </button>

                <div
                  id={panelId}
                  className={`principle-card__collapse ${isOpen ? 'is-open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="principle-card__collapse-inner">
                    <div className="principle-card__example">
                      <span className="principle-card__example-label">{principle.exampleLabel}</span>
                      <p className="principle-card__example-text">{principle.exampleDetail}</p>
                      <p className="principle-card__takeaway">{principle.takeaway}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
