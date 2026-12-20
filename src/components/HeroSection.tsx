import React from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import './HeroSection.css';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const { identity, links } = PROFILE_CONFIG;

  return (
    <section id="introduction" className="section section--hero" aria-labelledby="hero-heading">
      <div className="container hero">
        <div className="hero__content">
          <div className="hero__availability hero-stagger hero-stagger-1">
            <span className="hero__availability-dot" aria-hidden="true">
              <span className="hero__availability-ring" />
            </span>
            <span>{identity.availability}</span>
          </div>

          <h1 id="hero-heading" className="hero__name hero-stagger hero-stagger-2">
            {identity.name}
          </h1>

          <p className="hero__positioning hero-stagger hero-stagger-3">
            <span className="editorial-serif">“{identity.positioning}”</span>
          </p>

          <div className="hero__role-bar hero-stagger hero-stagger-4">
            <span className="hero__title">{identity.title}</span>
            <span className="hero__divider" aria-hidden="true" />
            <ul className="hero__tech-list" aria-label="Core focus technologies">
              {identity.techSummary.map((item) => (
                <li key={item} className="hero__tech-item">
                  {item}
                </li>
              ))}
            </ul>
            <p className="hero__tech-inline" aria-label="Core focus technologies">
              {identity.techSummary.join(' · ')}
            </p>
          </div>

          <p className="hero__intro hero__intro--desktop hero-stagger hero-stagger-4">
            {identity.shortIntro}
          </p>
          <p className="hero__intro hero__intro--mobile hero-stagger hero-stagger-4">
            {identity.mobileIntro}
          </p>

          <div className="hero__actions hero-stagger hero-stagger-5">
            {links.resumeUrl ? (
              <a href={links.resumeUrl} download className="btn btn--primary">
                <DownloadIcon size={16} />
                <span>Download Resume</span>
              </a>
            ) : (
              <button type="button" onClick={onOpenResume} className="btn btn--primary">
                <FileTextIcon size={16} />
                <span>Resume Summary</span>
              </button>
            )}

            {links.githubUrl && (
              <a
                href={links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={14} />
              </a>
            )}

            <a href="#selected-work" className="btn btn--secondary hero__work-btn">
              <span>Selected Work</span>
              <ArrowUpRightIcon size={14} />
            </a>

            {(links.email || links.githubUrl || links.linkedinUrl) && (
              <div className="hero__social-links" aria-label="Verified contact links">
                {links.email && (
                  <a
                    href={`mailto:${links.email}`}
                    className="hero__social-btn"
                    aria-label={`Email ${links.email}`}
                    title={`Email: ${links.email}`}
                  >
                    <MailIcon size={16} />
                  </a>
                )}
                {links.linkedinUrl && (
                  <a
                    href={links.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__social-btn"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                  >
                    <LinkedInIcon size={16} />
                  </a>
                )}
                {links.githubUrl && (
                  <a
                    href={links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__social-btn"
                    aria-label="GitHub profile"
                    title="GitHub"
                  >
                    <GitHubIcon size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="hero__media hero-stagger hero-stagger-3">
          <figure className="hero__portrait-frame">
            {identity.photoUrl ? (
              <img
                src={identity.photoUrl}
                alt={identity.photoAlt}
                className="hero__portrait-img"
                width={400}
                height={500}
              />
            ) : (
              <div
                className="hero__portrait-placeholder"
                role="img"
                aria-label="Default profile portrait placeholder for Kavin Subramani"
              >
                <div className="hero__placeholder-grid" aria-hidden="true" />
                <div className="hero__placeholder-core">
                  <svg
                    className="hero__placeholder-avatar"
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="currentColor"
                      strokeOpacity="0.16"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="60"
                      cy="46"
                      r="16"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeOpacity="0.65"
                    />
                    <path
                      d="M32 94c4.5-14.5 15.5-22 28-22s23.5 7.5 28 22"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeOpacity="0.65"
                    />
                  </svg>
                  <span className="hero__placeholder-monogram">{identity.monogram}</span>
                  <span className="hero__placeholder-caption">Profile Portrait Slot</span>
                </div>
                <div className="hero__placeholder-meta" aria-hidden="true">
                  <span>01 / INTRO</span>
                  <span>JAVA BACKEND</span>
                </div>
              </div>
            )}
          </figure>
          <div className="hero__scrim" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
