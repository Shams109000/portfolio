import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Webhook,
  KeyRound,
  ShieldCheck,
  CloudUpload,
  ImagePlus,
  CreditCard,
  WalletCards,
  Code2,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';

const LUCIDE_MAP = {
  Webhook,
  KeyRound,
  ShieldCheck,
  CloudUpload,
  ImagePlus,
  CreditCard,
  WalletCards,
};

function SkillIcon({ skill }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (skill.lucide && LUCIDE_MAP[skill.lucide]) {
    const Icon = LUCIDE_MAP[skill.lucide];
    return <Icon size={20} />;
  }

  if (skill.icon && !imgFailed) {
    return (
      <img
        src={skill.icon}
        alt=""
        loading="lazy"
        decoding="async"
        className={skill.invertOnDark ? 'invert-dark' : ''}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return <Code2 size={20} />;
}

export default function Skills() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container-editorial">
        <motion.div
          className="section-header"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">03 · Technical Skills</span>
          <h2 className="section-title">
            Tools & technologies I <span className="accent-text">build with.</span>
          </h2>
          <p className="section-subtitle">
            Organized across frontend interfaces, backend architecture, databases, and
            cloud/payment integrations used in personal and professional projects.
          </p>
        </motion.div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-chip ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-bg"
                    className="filter-chip-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                className="skill-tile interactive-hover"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="skill-icon-box" aria-hidden="true">
                  <SkillIcon skill={skill} />
                </div>
                <div className="skill-meta">
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-tag">{skill.tag}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
