import React, { useState } from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';
import { SectionHeader } from './SectionHeader';
import './ContactSection.css';

interface ContactSectionProps {
  onOpenResume: () => void;
}

type FormStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'submitted'; message: string }
  | { type: 'mailto'; message: string }
  | { type: 'pending'; message: string }
  | { type: 'error'; message: string };

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const { links, identity } = PROFILE_CONFIG;
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleCopyDraft = async () => {
    const formatted = `To: ${identity.name}\nFrom: ${name || '(Your Name)'} <${email || '(Your Email)'}>\n\n${message || '(Message)'}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to access clipboard in this browser. You can copy the text directly from the message box.',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message before continuing.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (links.contactEndpoint) {
      try {
        setStatus({ type: 'submitting' });
        const response = await fetch(links.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setStatus({
          type: 'submitted',
          message: 'Your message was delivered successfully. Thank you for reaching out.',
        });
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus({
          type: 'error',
          message: 'Could not reach the message endpoint right now. Please try email or try again later.',
        });
      }
      return;
    }

    if (links.email) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      );
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'mailto',
        message: `Opened your default email client addressed to ${links.email} with this draft pre-filled.`,
      });
      return;
    }

    setStatus({
      type: 'pending',
      message:
        'Direct submission integration is pending configuration (email and backend endpoint are not yet set in src/config/profile.ts). No message was transmitted—use "Copy Message Draft" below to save your text.',
    });
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          number="07"
          eyebrow="Connect"
          headingId="contact-heading"
          title={
            <>
              Let&apos;s <span className="editorial-serif">connect.</span>
            </>
          }
          subtitle="Have an opportunity or want to discuss a project? Feel free to reach out."
        />

        <div ref={ref} className={`contact-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Left Column: Four Uniform Contact Cards + Resume Bar */}
          <div className="surface-card contact-channels">
            <div className="contact-channels__intro">
              <h3 className="contact-channels__title">Direct Channels</h3>
              <p className="contact-channels__text">
                Verified contact details and profile channels. Unverified links are held back until confirmed.
              </p>
            </div>

            <div className="contact-cards-grid">
              {/* 1. Email */}
              {links.email ? (
                <a
                  href={`mailto:${links.email}`}
                  className="contact-card contact-card--interactive"
                  aria-label={`Email ${links.email}`}
                >
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <MailIcon size={18} />
                    </span>
                    <ArrowUpRightIcon size={16} className="contact-card__arrow" />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Email</span>
                    <span className="contact-card__value">{links.email}</span>
                  </div>
                </a>
              ) : (
                <div className="contact-card contact-card--pending">
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <MailIcon size={18} />
                    </span>
                    <span className="contact-card__status">Pending</span>
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Email</span>
                    <span className="contact-card__value contact-card__value--muted">
                      Email contact pending
                    </span>
                  </div>
                </div>
              )}

              {/* 2. LinkedIn */}
              {links.linkedinUrl ? (
                <a
                  href={links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card contact-card--interactive"
                  aria-label="Open Kavin Subramani LinkedIn profile"
                >
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <LinkedInIcon size={18} />
                    </span>
                    <ArrowUpRightIcon size={16} className="contact-card__arrow" />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">LinkedIn</span>
                    <span className="contact-card__value">LinkedIn profile</span>
                  </div>
                </a>
              ) : (
                <div className="contact-card contact-card--pending" aria-label="LinkedIn profile pending verification">
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <LinkedInIcon size={18} />
                    </span>
                    <span className="contact-card__status">Pending</span>
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">LinkedIn</span>
                    <span className="contact-card__value contact-card__value--muted">
                      LinkedIn profile
                    </span>
                  </div>
                </div>
              )}

              {/* 3. GitHub */}
              {links.githubUrl ? (
                <a
                  href={links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card contact-card--interactive"
                  aria-label="Open Kavin Subramani GitHub profile"
                >
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <GitHubIcon size={18} />
                    </span>
                    <ArrowUpRightIcon size={16} className="contact-card__arrow" />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">GitHub</span>
                    <span className="contact-card__value">GitHub profile</span>
                  </div>
                </a>
              ) : (
                <div className="contact-card contact-card--pending" aria-label="GitHub profile pending verification">
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <GitHubIcon size={18} />
                    </span>
                    <span className="contact-card__status">Pending</span>
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">GitHub</span>
                    <span className="contact-card__value contact-card__value--muted">
                      GitHub profile
                    </span>
                  </div>
                </div>
              )}

              {/* 4. Phone */}
              {links.phone ? (
                <a
                  href={`tel:${links.phone}`}
                  className="contact-card contact-card--interactive"
                  aria-label={`Call ${links.phone}`}
                >
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <PhoneIcon size={18} />
                    </span>
                    <ArrowUpRightIcon size={16} className="contact-card__arrow" />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Phone</span>
                    <span className="contact-card__value">{links.phone}</span>
                  </div>
                </a>
              ) : (
                <div className="contact-card contact-card--pending" aria-label="Phone contact pending verification">
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <PhoneIcon size={18} />
                    </span>
                    <span className="contact-card__status">Pending</span>
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Phone</span>
                    <span className="contact-card__value contact-card__value--muted">
                      Phone contact
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="contact-resume-bar">
              <span className="contact-resume-bar__label">
                <FileTextIcon size={15} />
                <span>Resume</span>
              </span>
              {links.resumeUrl ? (
                <a href={links.resumeUrl} download className="btn btn--secondary btn--sm">
                  <span>Download PDF</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              ) : (
                <button type="button" onClick={onOpenResume} className="btn btn--secondary btn--sm">
                  <span>View Resume Summary</span>
                  <ArrowUpRightIcon size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form className="surface-card contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__head">
              <h3 className="contact-form__title">Send a Note</h3>
              <p className="contact-form__subtitle">
                {links.contactEndpoint
                  ? 'Messages are delivered directly via the configured contact endpoint.'
                  : links.email
                    ? `Submitting opens a pre-filled email draft addressed to ${links.email}.`
                    : 'Form submission integration is pending verified email or endpoint setup.'}
              </p>
            </div>

            <div className="contact-form__fields">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-field__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-field__input"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-field__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-field__input"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-field__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Share role details, project context, or a question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-field__input form-field__textarea"
                  required
                />
              </div>
            </div>

            {status.type !== 'idle' && (
              <div
                className={`contact-form__status contact-form__status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'submitting' ? 'Sending message...' : status.message}
              </div>
            )}

            <div className="contact-form__actions">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={status.type === 'submitting'}
              >
                <MailIcon size={15} />
                <span>
                  {links.contactEndpoint
                    ? 'Send Message'
                    : links.email
                      ? 'Open Email Draft'
                      : 'Prepare Message'}
                </span>
              </button>

              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleCopyDraft}
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Draft Copied' : 'Copy Message Draft'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
