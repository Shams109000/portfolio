import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Building2, UserCheck, ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const prefersReduced = useReducedMotion();
  const [activeTrackId, setActiveTrackId] = useState('all');

  const currentTrack =
    EXPERIENCE.tracks.find((t) => t.id === activeTrackId) || EXPERIENCE.tracks[0];

  return (
    <section id="experience" className="section">
      <div className="container-editorial">
        <motion.div
          className="section-header"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">02 · Professional Experience</span>
          <h2 className="section-title">
            One year shipping <span className="accent-cyan">frontend & backend</span> systems.
          </h2>
          <p className="section-subtitle">
            Real-world industry experience building and maintaining full-stack features,
            REST APIs, authentication workflows, and database operations.
          </p>
        </motion.div>

        <motion.article
          className="experience-card"
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="experience-top">
            <div>
              <div className="exp-badge-row">
                <span className="badge-teal">
                  <Briefcase size={13} />
                  {EXPERIENCE.duration} · Verified Period
                </span>
                <span className="badge-muted">{EXPERIENCE.focus}</span>
              </div>

              <h3 className="exp-title">{EXPERIENCE.designation}</h3>

              <div className="exp-org-row">
                {EXPERIENCE.companyUrl ? (
                  <a
                    href={EXPERIENCE.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-company-link"
                  >
                    <Building2 size={14} />
                    {EXPERIENCE.companyName}
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className={EXPERIENCE.companyIsPlaceholder ? 'badge-placeholder' : 'badge-muted'}>
                    <Building2 size={13} />
                    {EXPERIENCE.companyName}
                  </span>
                )}
                <span className={EXPERIENCE.designationIsPlaceholder ? 'badge-placeholder' : 'badge-muted'}>
                  <UserCheck size={13} />
                  {EXPERIENCE.focus}
                </span>
              </div>

              <p className="exp-summary">{EXPERIENCE.summary}</p>
            </div>

            <div className="exp-period-box">
              <div>
                <div className="exp-period-label">Employment Period</div>
                <div
                  className="exp-period-value"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem' }}
                >
                  <Calendar size={16} color="var(--teal)" />
                  {EXPERIENCE.period}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem' }}>
                <div className="exp-period-label">Core Exposure</div>
                <div className="exp-applied-list">
                  {EXPERIENCE.appliedIn.map((item) => (
                    <span key={item} className="tech-pill" style={{ fontSize: '0.69rem' }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="exp-track-tabs" role="tablist" aria-label="Filter experience responsibilities">
            {EXPERIENCE.tracks.map((track) => {
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`exp-track-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTrackId(track.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="exp-track-pill"
                      className="exp-track-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {track.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              className="exp-resp-grid"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {currentTrack.items.map((item) => (
                <div key={item} className="exp-resp-item">
                  <CheckCircle2 size={17} className="exp-resp-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.article>
      </div>
    </section>
  );
}
