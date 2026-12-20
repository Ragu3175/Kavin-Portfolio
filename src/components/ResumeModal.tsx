import React, { useEffect } from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { CloseIcon, PrinterIcon } from './Icons';
import './ResumeModal.css';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { identity, links, production, projects, toolkitGroups, toolkitItems, journey } = PROFILE_CONFIG;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card resume-modal print-only-modal">
        <div className="resume-modal__topbar no-print">
          <div>
            <span className="resume-modal__eyebrow">Verified Profile Summary</span>
            <h2 id="resume-modal-title" className="resume-modal__title">
              {identity.name} — Resume View
            </h2>
          </div>

          <div className="resume-modal__topbar-actions">
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => window.print()}
            >
              <PrinterIcon size={14} />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              className="navbar__icon-btn"
              onClick={onClose}
              aria-label="Close resume summary"
            >
              <CloseIcon size={17} />
            </button>
          </div>
        </div>

        <div className="resume-modal__notice no-print">
          Standalone PDF attachment is pending configuration. Set <code>links.resumeUrl</code> in{' '}
          <code>src/config/profile.ts</code> to link a direct PDF download, or use{' '}
          <strong>Print / Save as PDF</strong> below for a clean formatted copy.
        </div>

        <article className="resume-sheet">
          <header className="resume-sheet__header">
            <div>
              <h3 className="resume-sheet__name">{identity.name}</h3>
              <p className="resume-sheet__role">{identity.title}</p>
            </div>
            <p className="resume-sheet__availability">
              {links.email ? `${links.email} · ` : ''}
              {identity.availability}
            </p>
          </header>

          <p className="resume-sheet__summary">{identity.shortIntro}</p>

          <section className="resume-sheet__section">
            <h4>Experience</h4>
            <div className="resume-sheet__row">
              <strong>{production.roleTitle}</strong>
              <span>{production.period}</span>
            </div>
            <p className="resume-sheet__text">{production.overview}</p>
            <ul className="resume-sheet__bullets">
              {production.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="resume-sheet__section">
            <h4>Project</h4>
            {projects.map((proj) => (
              <div key={proj.id} className="resume-sheet__block">
                <div className="resume-sheet__row">
                  <strong>{proj.name}</strong>
                  <span>{proj.stack.join(' · ')}</span>
                </div>
                <p className="resume-sheet__text">{proj.shortDescription}</p>
                <ul className="resume-sheet__bullets">
                  {proj.keyFunctionality.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-sheet__section">
            <h4>Technical Skills</h4>
            <div className="resume-sheet__skills">
              {toolkitGroups.map((group) => {
                const names = toolkitItems
                  .filter((i) => i.group === group.id)
                  .map((i) => i.name)
                  .join(', ');
                return (
                  <p key={group.id} className="resume-sheet__text">
                    <strong>{group.label}:</strong> {names}
                  </p>
                );
              })}
            </div>
          </section>

          <section className="resume-sheet__section">
            <h4>Education & Certification</h4>
            {journey.certifications.map((c) => (
              <div key={c.title} className="resume-sheet__row">
                <span>
                  <strong>{c.title}</strong> — {c.provider}
                </span>
                <span>{c.period}</span>
              </div>
            ))}
            {journey.education.map((e) => (
              <div key={e.degree} className="resume-sheet__row">
                <span>
                  <strong>{e.degree}</strong> — {e.institution}
                </span>
                <span>{e.period}</span>
              </div>
            ))}
          </section>

          <section className="resume-sheet__section">
            <h4>Languages</h4>
            <p className="resume-sheet__text">
              {journey.languages.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
