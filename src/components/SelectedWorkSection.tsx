import React, { useState } from 'react';
import { PROFILE_CONFIG, type ProjectCaseStudy } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon, ChevronDownIcon, GitHubIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './SelectedWorkSection.css';

interface CaseStudyCardProps {
  project: ProjectCaseStudy;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ project }) => {
  const [expanded, setExpanded] = useState(true);
  const [activeLayerId, setActiveLayerId] = useState(
    project.architectureOverview[1]?.id ?? project.architectureOverview[0]?.id ?? '',
  );

  const activeLayer =
    project.architectureOverview.find((n) => n.id === activeLayerId) ??
    project.architectureOverview[0];

  const detailsId = `case-study-details-${project.id}`;

  return (
    <article className="surface-card case-study">
      <div className="case-study__header">
        <div className="case-study__title-block">
          <div className="case-study__eyebrow-row">
            <span className="case-study__status">{project.statusLabel}</span>
            <ul className="case-study__stack" aria-label="Technology stack">
              {project.stack.map((tech) => (
                <li key={tech} className="case-study__tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <h3 className="case-study__title">{project.name}</h3>
          <p className="case-study__desc">{project.shortDescription}</p>
        </div>

        <div className="case-study__header-actions">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <GitHubIcon size={15} />
              <span>Repository</span>
              <ArrowUpRightIcon size={14} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <span>Live Demo</span>
              <ArrowUpRightIcon size={14} />
            </a>
          )}

          <button
            type="button"
            className="btn btn--secondary btn--sm"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'Collapse Case Study' : 'Inspect Case Study'}</span>
            <ChevronDownIcon
              size={15}
              className={`case-study__chevron ${expanded ? 'is-rotated' : ''}`}
            />
          </button>
        </div>
      </div>

      <div id={detailsId} className={`case-study__collapse ${expanded ? 'is-open' : ''}`}>
        <div className="case-study__collapse-inner">
          <div className="case-study__body">
            <div className="case-study__narrative">
              <div className="case-study__block">
                <h4 className="case-study__subhead">Problem Being Addressed</h4>
                <p className="case-study__text">{project.problem}</p>
              </div>

              <div className="case-study__block">
                <h4 className="case-study__subhead">Engineering Approach</h4>
                <p className="case-study__text">{project.approach}</p>
              </div>

              <div className="case-study__block">
                <h4 className="case-study__subhead">Key Functionality</h4>
                <ul className="case-study__features">
                  {project.keyFunctionality.map((feature) => (
                    <li key={feature} className="case-study__feature-item">
                      <span className="case-study__bullet" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="case-study__arch" aria-label="Architecture overview">
              <div className="case-study__arch-head">
                <h4 className="case-study__subhead">Architecture Overview</h4>
                <span className="case-study__arch-hint">Select a layer to inspect its responsibility</span>
              </div>

              <div className="arch-diagram">
                {project.architectureOverview.map((node, index) => {
                  const isActive = node.id === activeLayer?.id;
                  return (
                    <React.Fragment key={node.id}>
                      <button
                        type="button"
                        className={`arch-node ${isActive ? 'is-active' : ''}`}
                        onClick={() => setActiveLayerId(node.id)}
                        aria-pressed={isActive}
                      >
                        <span className="arch-node__layer">{node.layer}</span>
                        <span className="arch-node__title">{node.title}</span>
                      </button>
                      {index < project.architectureOverview.length - 1 && (
                        <div className="arch-connector" aria-hidden="true">
                          <span className="arch-connector__line" />
                          <span className="arch-connector__label">CRUD flow</span>
                          <span className="arch-connector__line" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {activeLayer && (
                <div className="arch-inspector" aria-live="polite">
                  <div className="arch-inspector__meta">
                    <span>{activeLayer.layer}</span>
                    <span>—</span>
                    <strong>{activeLayer.title}</strong>
                  </div>
                  <p className="arch-inspector__detail">{activeLayer.detail}</p>
                </div>
              )}

              {!project.repositoryUrl && !project.demoUrl && (
                <p className="case-study__link-note">
                  Source repository link can be added in <code>src/config/profile.ts</code> when ready for public sharing.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const SelectedWorkSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section id="selected-work" className="section" aria-labelledby="selected-work-heading">
      <div className="container">
        <SectionHeader
          number="03"
          eyebrow="Engineering Case Studies"
          headingId="selected-work-heading"
          title={
            <>
              Selected <span className="editorial-serif">Work</span>
            </>
          }
          subtitle="Verified project work documented around problem framing, data flow, and concrete functionality."
        />

        <div ref={ref} className={`work-stack reveal ${isVisible ? 'is-visible' : ''}`}>
          {PROFILE_CONFIG.projects.map((project) => (
            <CaseStudyCard key={project.id} project={project} />
          ))}

          <aside className="surface-card work-wip" aria-label="Additional work in progress">
            <div className="work-wip__left">
              <span className="work-wip__badge">In Progress</span>
              <h3 className="work-wip__title">More work in progress</h3>
              <p className="work-wip__text">
                Additional backend and full-stack Java projects are currently being built and documented—only verified, completed implementations are listed here.
              </p>
            </div>
            <a href="#logic-playground" className="btn btn--secondary btn--sm">
              <span>Explore Logic Playground</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};
