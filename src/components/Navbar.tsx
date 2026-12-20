import React, { useEffect, useState } from 'react';
import { PORTFOLIO_SECTIONS, PROFILE_CONFIG } from '../config/profile';
import type { ThemeMode } from '../hooks/useTheme';
import {
  CloseIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from './Icons';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const { githubUrl, linkedinUrl, resumeUrl, resumeFileName } = PROFILE_CONFIG.links;

  return (
    <header className={`navbar no-print ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#introduction" className="navbar__brand" aria-label="Kavin Subramani — Back to top">
          <span className="navbar__monogram" aria-hidden="true">
            {PROFILE_CONFIG.identity.monogram}
          </span>
          <span className="navbar__name">{PROFILE_CONFIG.identity.name}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary sections">
          {PORTFOLIO_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="navbar__link-num">{item.number}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-btn navbar__social-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={17} />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-btn navbar__social-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
          )}

          {resumeUrl ? (
            <a
              href={resumeUrl}
              download={resumeFileName}
              className="btn btn--secondary btn--sm navbar__resume-btn"
            >
              <FileTextIcon size={14} />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn--secondary btn--sm navbar__resume-btn"
            >
              <FileTextIcon size={14} />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="navbar__icon-btn"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Dark theme' : 'Light theme'}
          >
            {theme === 'light' ? <MoonIcon size={17} /> : <SunIcon size={17} />}
          </button>

          <button
            type="button"
            className="navbar__icon-btn navbar__menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop + Drawer */}
      {mobileOpen && (
        <div
          className="navbar__mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        id="mobile-navigation-drawer"
        className={`navbar__mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        hidden={!mobileOpen}
      >
        <div className="container navbar__mobile-inner">
          <nav aria-label="Mobile section navigation" className="navbar__mobile-links">
            {PORTFOLIO_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`navbar__mobile-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="navbar__mobile-num">{item.number}</span>
                  <span>{item.fullTitle}</span>
                </a>
              );
            })}
          </nav>

          <div className="navbar__mobile-footer">
            {resumeUrl ? (
              <a
                href={resumeUrl}
                download={resumeFileName}
                className="btn btn--primary btn--sm"
                onClick={handleLinkClick}
              >
                <FileTextIcon size={15} />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  handleLinkClick();
                  onOpenResume();
                }}
              >
                <FileTextIcon size={15} />
                <span>View Resume Summary</span>
              </button>
            )}

            {(githubUrl || linkedinUrl) && (
              <div className="navbar__mobile-socials">
                {githubUrl && (
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--sm">
                    <GitHubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}
                {linkedinUrl && (
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--sm">
                    <LinkedInIcon size={15} />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
