import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="navbar-inner" aria-label="Primary navigation">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <span className="nav-brand-mark" aria-hidden="true">
              SA
            </span>
            <span>{PROFILE.shortName}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              download="MD_Shams_Alam_Ansari_Resume.pdf"
              className="btn-secondary nav-resume-btn"
            >
              <Download size={14} />
              Resume
            </a>
            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div>
                <div className="mobile-drawer-header">
                  <span className="nav-brand">
                    <span className="nav-brand-mark">SA</span>
                    <span>{PROFILE.shortName}</span>
                  </span>
                  <button
                    type="button"
                    className="nav-mobile-toggle"
                    style={{ display: 'inline-flex' }}
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                <ul className="mobile-nav-list">
                  {NAV_ITEMS.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`mobile-nav-link ${activeId === item.id ? 'is-active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                      >
                        <span>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--teal)', marginRight: '0.7rem' }}>
                            0{idx + 1}
                          </span>
                          {item.label}
                        </span>
                        <ArrowUpRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={PROFILE.resumeUrl}
                  download="MD_Shams_Alam_Ansari_Resume.pdf"
                  className="btn-primary"
                  style={{ width: '100%' }}
                >
                  <Download size={16} />
                  Download Resume
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ width: '100%' }}
                >
                  GitHub Profile
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
