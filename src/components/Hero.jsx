import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container-editorial">
        <div className="hero-grid">
          {/* Left Editorial Column */}
          <motion.div
            variants={container}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <div className="hero-status">
                <span className="status-dot" aria-hidden="true" />
                <span>{PROFILE.availabilityText}</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="hero-identity">
              <span className="hero-name">{PROFILE.fullName}</span>
              <span className="hero-role">{PROFILE.roleLine}</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="hero-headline">
              Building Digital Experiences That{' '}
              <span className="hero-headline-accent">Make an Impact.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="hero-copy">
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div variants={fadeUp} className="hero-ctas">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo('projects')}
              >
                Explore My Work
                <ArrowDownRight size={18} />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="MD_Shams_Alam_Ansari_Resume.pdf"
                className="btn-secondary"
              >
                <Download size={16} />
                Download Resume
              </a>

              <button
                type="button"
                className="btn-ghost"
                onClick={() => scrollTo('contact')}
              >
                Contact Me
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="hero-meta-bar">
              <div className="hero-socials">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-pill"
                  aria-label="GitHub profile"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-pill"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="icon-pill"
                  aria-label="Send email"
                >
                  <Mail size={18} />
                </a>
              </div>

              <div className="hero-quick-facts">
                <span>
                  <strong>1 Year</strong> Professional Exp.
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <MapPin size={13} color="var(--teal)" />
                  Asansol, IN
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Portrait Stage */}
          <motion.div
            className="hero-visual"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="portrait-stage">
              <div className="portrait-ring-glow" aria-hidden="true" />
              <div className="portrait-accent-corner tl" aria-hidden="true" />
              <div className="portrait-accent-corner br" aria-hidden="true" />

              <TiltCard maxTilt={6} style={{ width: '100%', height: '100%' }}>
                <div className="portrait-frame">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of MD Shams Alam Ansari, Full-Stack Developer"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="portrait-caption">
                    <div>
                      <div className="portrait-caption-title">MD Shams Alam Ansari</div>
                      <div className="portrait-caption-sub">Frontend · Backend · MERN</div>
                    </div>
                    <span className="badge-teal" style={{ padding: '0.26rem 0.65rem', fontSize: '0.68rem' }}>
                      MERN
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Subtle Floating Tech Chips */}
              <motion.div
                className="floating-chip floating-chip-1"
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="floating-chip-dot" style={{ background: '#00D9FF' }} />
                React.js · Vite
              </motion.div>

              <motion.div
                className="floating-chip floating-chip-2"
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, 9, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <span className="floating-chip-dot" style={{ background: '#00BFA6' }} />
                Node · Express
              </motion.div>

              <motion.div
                className="floating-chip floating-chip-3"
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <span className="floating-chip-dot" style={{ background: '#34D399' }} />
                MongoDB · APIs
              </motion.div>
            </div>
          </motion.div>
        </div>

        <a
          href="#about"
          className="scroll-indicator"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('about');
          }}
        >
          <span className="scroll-mouse" aria-hidden="true">
            <motion.span
              className="scroll-wheel"
              animate={prefersReduced ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
