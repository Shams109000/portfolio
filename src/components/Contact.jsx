import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

export default function Contact() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [submitError, setSubmitError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!FORMSPREE_ENDPOINT) {
      setStatus('error');
      setSubmitError(
        `Form endpoint is not configured. Please email me directly at ${PROFILE.email}.`
      );
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`,
          message: values.message.trim(),
          _gotcha: values._gotcha,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setValues({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      } else {
        let errorMessage = `Something went wrong. Please try again or email ${PROFILE.email} directly.`;
        try {
          const data = await response.json();
          if (Array.isArray(data?.errors) && data.errors.length > 0) {
            errorMessage = data.errors.map((err) => err.message).join(' ');
          } else if (data?.error) {
            errorMessage = data.error;
          }
        } catch {
          // Keep default error message when response body is not JSON
        }
        setStatus('error');
        setSubmitError(errorMessage);
      }
    } catch {
      setStatus('error');
      setSubmitError(
        `Unable to send your message right now. Please check your connection or email ${PROFILE.email} directly.`
      );
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section id="contact" className="section">
      <div className="container-editorial">
        <div className="contact-grid">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '1rem' }}>
              06 · Contact
            </span>
            <h2 className="contact-headline">
              Have an Idea? Let&apos;s Build{' '}
              <span className="hero-headline-accent">Something Great.</span>
            </h2>
            <p className="contact-copy">
              I&apos;m open to Full-Stack Developer roles, backend/frontend opportunities,
              and thoughtful engineering collaborations. Reach out directly through any
              channel below.
            </p>

            <div className="contact-channels">
              <div className="channel-row">
                <div className="channel-left">
                  <div className="channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="channel-label">Email</div>
                    <a href={`mailto:${PROFILE.email}`} className="channel-value">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} color="var(--teal)" /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <div className="channel-left">
                  <div className="channel-icon" aria-hidden="true">
                    <GithubIcon size={18} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="channel-label">GitHub</div>
                    <div className="channel-value">github.com/Shams109000</div>
                  </div>
                </div>
                <ArrowUpRight size={16} color="var(--muted)" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <div className="channel-left">
                  <div className="channel-icon" aria-hidden="true">
                    <LinkedinIcon size={18} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="channel-label">LinkedIn</div>
                    <div className="channel-value">md-shams-alam-ansari</div>
                  </div>
                </div>
                <ArrowUpRight size={16} color="var(--muted)" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot field for spam filtering */}
              <input
                type="text"
                name="_gotcha"
                value={values._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Alex Sharma"
                    value={values.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    autoComplete="name"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field full">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Full-Stack Developer Opportunity"
                    value={values.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="form-input"
                  />
                </div>

                <div className="form-field full">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about the role, project, or collaboration you have in mind..."
                    value={values.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <div className="form-field full">
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSubmitting}
                    style={{ width: '100%' }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="spin-icon" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {status === 'success' && (
                <div className="form-success-banner" role="status" aria-live="polite">
                  <Check size={16} />
                  <span>
                    Thank you! Your message has been sent successfully. I&apos;ll get back to
                    you soon.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div className="form-error-banner" role="alert" aria-live="assertive">
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{submitError}</span>
                </div>
              )}

              <p className="form-note">
                Messages are delivered directly via Formspree — no need to open an email app.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
