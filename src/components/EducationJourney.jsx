import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Briefcase, ArrowUpRight } from 'lucide-react';
import { TIMELINE, JOURNEY_STEPS } from '../data/portfolioData';

export default function EducationJourney() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="education" className="section">
      <div className="container-editorial">
        <motion.div
          className="section-header"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">05 · Education & Experience Timeline</span>
          <h2 className="section-title">
            Academic foundations meets <span className="accent-cyan">industry practice.</span>
          </h2>
          <p className="section-subtitle">
            My genuine progression from undergraduate computer applications through
            one year of professional full-stack experience and postgraduate studies.
          </p>
        </motion.div>

        <div className="timeline-wrap">
          <div className="timeline-line" aria-hidden="true" />
          {TIMELINE.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`timeline-item ${item.type === 'experience' ? 'is-experience' : ''}`}
              initial={prefersReduced ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="timeline-node" aria-hidden="true" />

              <div className="timeline-top-row">
                <span className={item.type === 'experience' ? 'badge-teal' : 'badge-muted'}>
                  {item.type === 'experience' ? (
                    <Briefcase size={13} />
                  ) : (
                    <GraduationCap size={13} />
                  )}
                  {item.badge}
                </span>
                <span className="timeline-period">{item.period}</span>
              </div>

              <h3 className="timeline-title">{item.title}</h3>
              <div className="timeline-inst">
                {item.institutionUrl ? (
                  <a
                    href={item.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="timeline-inst-link"
                  >
                    {item.institution}
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span>{item.institution}</span>
                )}
                <span className="tech-pill" style={{ fontSize: '0.7rem', color: 'var(--teal)' }}>
                  {item.meta}
                </span>
              </div>
              <p className="timeline-desc">{item.description}</p>
            </motion.article>
          ))}
        </div>

        {/* Development Journey Track */}
        <motion.div
          className="journey-block"
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Development Journey</span>
          <div className="journey-grid">
            {JOURNEY_STEPS.map((entry) => (
              <div key={entry.step} className="journey-step">
                <div className="journey-step-num">{entry.step}</div>
                <div className="journey-step-title">{entry.title}</div>
                <div className="journey-step-period">{entry.period}</div>
                <p className="journey-step-detail">{entry.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
