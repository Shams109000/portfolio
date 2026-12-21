import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT } from '../data/portfolioData';

export default function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="section">
      <div className="container-editorial">
        <motion.div
          className="section-header"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">01 · About Me</span>
          <h2 className="section-title">
            Engineering complete web products, <span className="accent-text">from UI to API.</span>
          </h2>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-prose"
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="about-lead">{ABOUT.paragraphs[0]}</p>
            <p className="about-body">{ABOUT.paragraphs[1]}</p>
            <p className="about-body">{ABOUT.paragraphs[2]}</p>

            <div className="about-stat-strip">
              <div>
                <div className="about-stat-value">1 Year</div>
                <div className="about-stat-label">Industry Experience</div>
              </div>
              <div>
                <div className="about-stat-value">MERN</div>
                <div className="about-stat-label">Core Stack Focus</div>
              </div>
              <div>
                <div className="about-stat-value">MCA</div>
                <div className="about-stat-label">2025 – 2027 Pursuing</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="capabilities-list"
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {ABOUT.highlights.map((item) => (
              <div key={item.index} className="capability-row">
                <span className="capability-index">{item.index}</span>
                <div>
                  <h3 className="capability-title">{item.title}</h3>
                  <p className="capability-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
