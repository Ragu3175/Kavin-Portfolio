import React, { useState } from 'react';
import { PROFILE_CONFIG } from '../config/profile';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GitHubIcon,
  GlobeIcon,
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

function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const { links, identity } = PROFILE_CONFIG;
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const [copied, setCopied] = useState(false);
  const [emailHelperOpen, setEmailHelperOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [draftMailtoParams, setDraftMailtoParams] = useState<{ subject: string; body: string } | null>(null);

  const buildGmailUrl = (to: string, subject?: string, body?: string) => {
    const params = new URLSearchParams({ view: 'cm', fs: '1', to });
    if (subject) params.set('su', subject);
    if (body) params.set('body', body);
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const handleCopyEmail = async () => {
    if (!links.email) return;
    try {
      await navigator.clipboard.writeText(links.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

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
      const subjectText = `Portfolio Inquiry from ${trimmedName}`;
      const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
      const subject = encodeURIComponent(subjectText);
      const body = encodeURIComponent(bodyText);
      setDraftMailtoParams({ subject: subjectText, body: bodyText });
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'mailto',
        message: `Triggered your default mail app for ${links.email}. If nothing opened, use "Open in Gmail" below.`,
      });
      return;
    }

    setStatus({
      type: 'pending',
      message:
        'Direct submission integration is pending configuration. No message was transmitted—use "Copy Message Draft" below to save your text.',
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
          {/* Left Column: Five Confirmed Direct Channels + Resume Download */}
          <div className="surface-card contact-channels">
            <div className="contact-channels__intro">
              <h3 className="contact-channels__title">Direct Channels</h3>
              <p className="contact-channels__text">
                Reach out directly via email, phone, GitHub, LinkedIn, or view the live portfolio link.
              </p>
            </div>

            <div className="contact-cards-grid">
              {/* 1. Email */}
              {links.email && (
                <a
                  href={`mailto:${links.email}`}
                  className="contact-card contact-card--interactive"
                  aria-label={`Email ${links.email}`}
                  onClick={() => setEmailHelperOpen(true)}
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
              )}

              {/* 2. Phone */}
              {links.phone && (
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
              )}

              {/* 3. GitHub */}
              {links.githubUrl && (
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
                    <span className="contact-card__value">
                      {formatDisplayUrl(links.githubUrl)}
                    </span>
                  </div>
                </a>
              )}

              {/* 4. LinkedIn */}
              {links.linkedinUrl && (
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
                    <span className="contact-card__value">
                      {formatDisplayUrl(links.linkedinUrl)}
                    </span>
                  </div>
                </a>
              )}

              {/* 5. Website */}
              {links.websiteUrl && (
                <a
                  href={links.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card contact-card--interactive contact-card--wide"
                  aria-label="Open Kavin Subramani Portfolio Website"
                >
                  <div className="contact-card__top">
                    <span className="contact-card__icon">
                      <GlobeIcon size={18} />
                    </span>
                    <ArrowUpRightIcon size={16} className="contact-card__arrow" />
                  </div>
                  <div className="contact-card__body">
                    <span className="contact-card__label">Website</span>
                    <span className="contact-card__value">
                      {formatDisplayUrl(links.websiteUrl)}
                    </span>
                  </div>
                </a>
              )}
            </div>

            {links.email && emailHelperOpen && (
              <div className="contact-email-fallback" role="status" aria-live="polite">
                <p className="contact-email-fallback__text">
                  No mail app opened? Compose directly in Gmail or copy{' '}
                  <strong>{links.email}</strong>:
                </p>
                <div className="contact-email-fallback__actions">
                  <a
                    href={buildGmailUrl(links.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <MailIcon size={14} />
                    <span>Open in Gmail</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn--secondary btn--sm"
                  >
                    {emailCopied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{emailCopied ? 'Email Copied' : 'Copy Email'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="contact-resume-bar">
              <span className="contact-resume-bar__label">
                <FileTextIcon size={15} />
                <span>Official Resume</span>
              </span>
              {links.resumeUrl ? (
                <a
                  href={links.resumeUrl}
                  download={links.resumeFileName}
                  className="btn btn--secondary btn--sm"
                >
                  <span>Download Resume PDF</span>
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
                <p>{status.type === 'submitting' ? 'Sending message...' : status.message}</p>
                {status.type === 'mailto' && links.email && (
                  <div className="contact-form__fallback-row">
                    <a
                      href={buildGmailUrl(
                        links.email,
                        draftMailtoParams?.subject,
                        draftMailtoParams?.body,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <MailIcon size={14} />
                      <span>Open in Gmail</span>
                      <ArrowUpRightIcon size={13} />
                    </a>
                  </div>
                )}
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
