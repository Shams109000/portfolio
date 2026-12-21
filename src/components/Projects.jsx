import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Lock,
  CalendarClock,
  ShieldCheck,
  CloudUpload,
  Stethoscope,
  Server,
  Clock,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import {
  CULINARY_COMPASS,
  HOSPITAL_PROJECT,
  OTHER_FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
} from '../data/portfolioData';
import TiltCard from './TiltCard';

function BrowserMockup({ url, children }) {
  return (
    <div className="browser-frame">
      <div className="browser-chrome">
        <div className="browser-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-url">{url}</div>
      </div>
      <div className="browser-viewport">{children}</div>
    </div>
  );
}

export default function Projects() {
  const prefersReduced = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  const slides = CULINARY_COMPASS.screenshots;
  const activeSlide = slides[slideIdx];

  useEffect(() => {
    if (prefersReduced || isPaused || lightboxImg) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, lightboxImg, slides.length]);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImg]);

  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % slides.length);

  return (
    <section id="projects" className="section">
      <div className="container-editorial">
        <motion.div
          className="section-header"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">04 · Featured Projects</span>
          <h2 className="section-title">
            Selected work built with <span className="accent-text">craft & architecture.</span>
          </h2>
          <p className="section-subtitle">
            From my flagship full-stack application Culinary Compass to real-world
            healthcare workflows contributed during employment and deployed MERN projects.
          </p>
        </motion.div>

        <div className="projects-stack">
          {/* ============ PROJECT 1: CULINARY COMPASS (FLAGSHIP) ============ */}
          <motion.article
            className="flagship-card"
            initial={prefersReduced ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flagship-top">
              <div>
                <span className="badge-teal">{CULINARY_COMPASS.eyebrow}</span>
                <h3 className="flagship-title">{CULINARY_COMPASS.name}</h3>
                <p className="flagship-subtitle">{CULINARY_COMPASS.subtitle}</p>
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--dim)' }}>
                PROJECT 01 / 04
              </div>
            </div>

            <div className="flagship-grid">
              <div>
                <TiltCard maxTilt={4}>
                  <BrowserMockup url={activeSlide.route}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={`Culinary Compass — ${activeSlide.label}`}
                        initial={prefersReduced ? false : { opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.4 }}
                      />
                    </AnimatePresence>
                    <button
                      type="button"
                      className="browser-zoom-btn"
                      onClick={() => setLightboxImg(activeSlide)}
                      aria-label={`Inspect ${activeSlide.label} screenshot full size`}
                    >
                      <Maximize2 size={13} />
                      Inspect
                    </button>
                  </BrowserMockup>
                </TiltCard>

                <div className="slide-caption-bar">
                  <div className="slide-caption-text">
                    <strong style={{ color: 'var(--text)', marginRight: '0.45rem' }}>
                      {activeSlide.label}:
                    </strong>
                    {activeSlide.caption}
                  </div>
                  <div className="slide-nav-btns">
                    <button
                      type="button"
                      className="slide-nav-btn"
                      onClick={prevSlide}
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="slide-nav-btn"
                      onClick={nextSlide}
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div className="slide-thumbs" role="tablist" aria-label="Culinary Compass screens">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIdx}
                      className={`slide-thumb-pill ${idx === slideIdx ? 'is-active' : ''}`}
                      onClick={() => setSlideIdx(idx)}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="project-desc">{CULINARY_COMPASS.description}</p>

                <div className="tech-stack-row">
                  {CULINARY_COMPASS.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="feature-checklist">
                  {CULINARY_COMPASS.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  {CULINARY_COMPASS.liveUrl ? (
                    <a
                      href={CULINARY_COMPASS.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-sm"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span
                      className="demo-pending-note"
                      title="Production URL will be linked once verified"
                    >
                      <Clock size={13} color="var(--cyan)" />
                      Live Demo URL Pending
                    </span>
                  )}
                  <a
                    href={CULINARY_COMPASS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <GithubIcon size={15} />
                    View Source Code
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ============ PROJECT 2: HOSPITAL & DOCTOR PLATFORM ============ */}
          <motion.article
            className="hospital-card"
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', marginBottom: '0.85rem' }}>
                <span className="badge-teal">
                  <Lock size={12} />
                  {HOSPITAL_PROJECT.badge}
                </span>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--dim)' }}>
                  02 / 04
                </span>
              </div>

              <h3 className="project-row-title">{HOSPITAL_PROJECT.name}</h3>
              <p className="project-row-sub">{HOSPITAL_PROJECT.subtitle}</p>
              <p className="project-desc">{HOSPITAL_PROJECT.description}</p>

              <div className="tech-stack-row">
                {HOSPITAL_PROJECT.stack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="feature-checklist">
                {HOSPITAL_PROJECT.contributions.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="confidential-note">{HOSPITAL_PROJECT.note}</div>
            </div>

            {/* Abstract Architecture Visualization (NOT a confidential screenshot) */}
            <TiltCard maxTilt={4}>
              <div className="arch-mockup" aria-label="Conceptual system architecture overview">
                <div className="arch-header">
                  <span style={{ color: 'var(--cyan)' }}>CONCEPTUAL ARCHITECTURE</span>
                  <span>PRIVATE COMPANY SYSTEM</span>
                </div>

                <div className="arch-modules">
                  <div className="arch-node">
                    <Stethoscope size={18} className="arch-node-icon" />
                    <div className="arch-node-title">Doctor & Admin Modules</div>
                    <div className="arch-node-sub">Profile & schedule workflows</div>
                  </div>

                  <div className="arch-node">
                    <CalendarClock size={18} className="arch-node-icon" />
                    <div className="arch-node-title">Slot Management</div>
                    <div className="arch-node-sub">Availability & appointment APIs</div>
                  </div>

                  <div className="arch-node">
                    <ShieldCheck size={18} className="arch-node-icon" />
                    <div className="arch-node-title">MPIN, OTP & RBAC</div>
                    <div className="arch-node-sub">Secure login & password reset</div>
                  </div>

                  <div className="arch-node">
                    <CloudUpload size={18} className="arch-node-icon" />
                    <div className="arch-node-title">AWS S3 Signed URLs</div>
                    <div className="arch-node-sub">Protected document storage</div>
                  </div>
                </div>

                <div className="arch-flow-bar">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Server size={13} />
                    Client → REST API → RBAC → MongoDB / S3
                  </span>
                  <span>2024 – 2025</span>
                </div>
              </div>
            </TiltCard>
          </motion.article>

          {/* ============ PROJECTS 3 & 4: WANDERLUST & E-COMMERCE ============ */}
          {OTHER_FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className={`project-row ${idx % 2 === 1 ? 'is-reversed' : ''}`}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="project-row-media">
                <TiltCard maxTilt={5}>
                  <BrowserMockup url={project.route}>
                    <img
                      src={project.image}
                      alt={`${project.name} application screenshot`}
                      loading="lazy"
                      decoding="async"
                      style={{
                        objectPosition: project.imagePosition || 'top center',
                        objectFit: project.imageFit || 'cover',
                        backgroundColor: project.imageFit === 'contain' ? '#ffffff' : undefined,
                      }}
                    />
                  </BrowserMockup>
                </TiltCard>
              </div>

              <div>
                <div className="project-row-index">PROJECT {project.index} / 04</div>
                <h3 className="project-row-title">{project.name}</h3>
                <p className="project-row-sub">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="tech-stack-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="feature-checklist">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <Check size={15} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-sm"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <GithubIcon size={15} />
                    {project.backendCodeUrl ? 'Frontend Code' : 'View Source Code'}
                  </a>
                  {project.backendCodeUrl && (
                    <a
                      href={project.backendCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      <GithubIcon size={15} />
                      Backend Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}

          {/* ============ ADDITIONAL PROJECTS ARCHIVE ============ */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="archive-header">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                More Builds & UI Practice
              </h3>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--dim)' }}>
                Preserved from Portfolio Archive
              </span>
            </div>

            <div className="archive-grid">
              {ARCHIVE_PROJECTS.map((item) => (
                <a
                  key={item.name}
                  href={item.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-card"
                >
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                  <div className="archive-card-body">
                    <div className="archive-card-title">{item.name}</div>
                    <p className="archive-card-desc">{item.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {item.tech.map((t) => (
                        <span key={t} className="tech-pill" style={{ fontSize: '0.66rem', padding: '0.2rem 0.55rem' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="archive-card-footer">
                      <span>View Source Code</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox for Full-Size Screenshot Inspection */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxImg.label} screenshot preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightboxImg.src} alt={lightboxImg.label} />
              <div className="lightbox-bar">
                <div>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text)' }}>
                    {lightboxImg.label}
                  </strong>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.15rem' }}>
                    {lightboxImg.caption}
                  </p>
                </div>
                <button
                  type="button"
                  className="slide-nav-btn"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
