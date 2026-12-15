import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  headingId: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  eyebrow,
  title,
  subtitle,
  headingId,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>(0.15);

  return (
    <header ref={ref} className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="section-header__meta">
        <span>{number}</span>
        <span className="section-header__rule" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={headingId} className="section-header__title">
        {title}
      </h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
};
