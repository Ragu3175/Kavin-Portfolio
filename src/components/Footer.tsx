import React from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const year = CURRENT_YEAR;
  const { identity, links } = PROFILE_CONFIG;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer no-print">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{identity.name}</span>
          <span className="footer__copy">
            © {year} · {identity.title}
          </span>
        </div>

        <div className="footer__right">
          {(links.email || links.githubUrl || links.linkedinUrl) && (
            <div className="footer__socials" aria-label="Social links">
              {links.email && (
                <a
                  href={`mailto:${links.email}`}
                  className="footer__social-link"
                  aria-label="Email Kavin Subramani"
                >
                  <MailIcon size={15} />
                </a>
              )}
              {links.githubUrl && (
                <a
                  href={links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={15} />
                </a>
              )}
              {links.linkedinUrl && (
                <a
                  href={links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={15} />
                </a>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn--secondary btn--sm"
            aria-label="Back to top"
          >
            <ArrowUpIcon size={14} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
