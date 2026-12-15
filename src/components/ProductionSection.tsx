import React, { useState } from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';
import './ProductionSection.css';

export const ProductionSection: React.FC = () => {
  const { production } = PROFILE_CONFIG;
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  const activeStage = production.stages[activeStageIndex];

  return (
    <section id="inside-production" className="section" aria-labelledby="production-heading">
      <div className="container">
        <SectionHeader
          number="04"
          eyebrow="Production Experience"
          headingId="production-heading"
          title={
            <>
              Inside <span className="editorial-serif">Production</span>
            </>
          }
          subtitle="Real-world operational discipline in Salesforce Production Support & Administration—debugging live behavior, validating data, and coordinating fixes under SLA commitments."
        />

        <div ref={ref} className={`production-layout reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Role Summary Card */}
          <div className="surface-card production-summary">
            <div className="production-summary__top">
              <div>
                <span className="production-summary__period">{production.period}</span>
                <h3 className="production-summary__role">{production.roleTitle}</h3>
              </div>
              <span className="production-summary__badge">Live Production Support</span>
            </div>

            <p className="production-summary__overview">{production.overview}</p>

            <div className="production-summary__grid">
              <h4 className="production-summary__label">Core Operational Responsibilities</h4>
              <ul className="production-resp-list">
                {production.responsibilities.map((item) => (
                  <li key={item} className="production-resp-item">
                    <span className="production-resp-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Incident Lifecycle */}
          <div className="surface-card lifecycle-panel" aria-label="Interactive incident lifecycle">
            <div className="lifecycle-panel__header">
              <div>
                <h3 className="lifecycle-panel__title">Incident Resolution Lifecycle</h3>
                <p className="lifecycle-panel__note">{production.illustrativeNote}</p>
              </div>
            </div>

            <div className="lifecycle-steps" role="tablist" aria-label="Incident lifecycle stages">
              {production.stages.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    id={`stage-tab-${stage.id}`}
                    aria-selected={isActive}
                    aria-controls={`stage-panel-${stage.id}`}
                    className={`lifecycle-step ${isActive ? 'is-active' : ''} ${idx < activeStageIndex ? 'is-passed' : ''}`}
                    onClick={() => setActiveStageIndex(idx)}
                  >
                    <span className="lifecycle-step__num">{stage.step}</span>
                    <span className="lifecycle-step__title">{stage.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Progress Rail */}
            <div className="lifecycle-rail" aria-hidden="true">
              <div
                className="lifecycle-rail__fill"
                style={{
                  width: `${((activeStageIndex + 1) / production.stages.length) * 100}%`,
                }}
              />
            </div>

            {activeStage && (
              <div
                id={`stage-panel-${activeStage.id}`}
                role="tabpanel"
                aria-labelledby={`stage-tab-${activeStage.id}`}
                className="lifecycle-detail"
              >
                <div className="lifecycle-detail__head">
                  <span className="lifecycle-detail__badge">Stage {activeStage.step}</span>
                  <h4 className="lifecycle-detail__title">{activeStage.title}</h4>
                </div>
                <p className="lifecycle-detail__summary">{activeStage.summary}</p>
                <ul className="lifecycle-detail__list">
                  {activeStage.activities.map((activity) => (
                    <li key={activity} className="lifecycle-detail__item">
                      <span className="lifecycle-detail__marker" aria-hidden="true" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>

                <div className="lifecycle-detail__nav">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    disabled={activeStageIndex === 0}
                    onClick={() => setActiveStageIndex((i) => Math.max(0, i - 1))}
                  >
                    Previous Stage
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    disabled={activeStageIndex === production.stages.length - 1}
                    onClick={() =>
                      setActiveStageIndex((i) => Math.min(production.stages.length - 1, i + 1))
                    }
                  >
                    Next Stage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
