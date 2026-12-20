import React from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';
import './JourneySection.css';

export const JourneySection: React.FC = () => {
  const { journey } = PROFILE_CONFIG;
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section id="journey" className="section" aria-labelledby="journey-heading">
      <div className="container">
        <SectionHeader
          number="06"
          eyebrow="Background & Foundations"
          headingId="journey-heading"
          title={
            <>
              The <span className="editorial-serif">Journey</span>
            </>
          }
          subtitle="Academic background, structured technical training, and working languages."
        />

        <div ref={ref} className={`journey-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Timeline Column: Education & Certification */}
          <div className="surface-card journey-timeline-card">
            <h3 className="journey-card__heading">Education & Certification</h3>

            <ol className="journey-timeline">
              {journey.certifications.map((cert) => (
                <li key={cert.title} className="journey-item">
                  <span className="journey-item__marker" aria-hidden="true" />
                  <div className="journey-item__content">
                    <div className="journey-item__meta">
                      <span className="journey-item__tag">Certification</span>
                      <span className="journey-item__period">{cert.period}</span>
                    </div>
                    <h4 className="journey-item__title">{cert.title}</h4>
                    <p className="journey-item__org">{cert.provider}</p>
                    <p className="journey-item__note">{cert.note}</p>
                  </div>
                </li>
              ))}

              {journey.education.map((edu) => (
                <li key={edu.degree} className="journey-item">
                  <span className="journey-item__marker" aria-hidden="true" />
                  <div className="journey-item__content">
                    <div className="journey-item__meta">
                      <span className="journey-item__tag">Education</span>
                      <span className="journey-item__period">{edu.period}</span>
                    </div>
                    <h4 className="journey-item__title">{edu.degree}</h4>
                    <p className="journey-item__org">{edu.institution}</p>
                    <p className="journey-item__note">{edu.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Languages Column */}
          <aside className="surface-card journey-languages-card" aria-label="Languages">
            <h3 className="journey-card__heading">Languages</h3>
            <p className="journey-languages__intro">
              Clear verbal and written communication across technical collaboration and production support environments.
            </p>

            <ul className="languages-list">
              {journey.languages.map((lang) => (
                <li key={lang.name} className="language-row">
                  <span className="language-row__name">{lang.name}</span>
                  <span className="language-row__level">{lang.proficiency}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};
