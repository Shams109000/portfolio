import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-inner">
          <div>
            <a href="#home" className="nav-brand">
              <span className="nav-brand-mark" aria-hidden="true">
                SA
              </span>
              <span>{PROFILE.fullName}</span>
            </a>
            <p style={{ color: 'var(--dim)', fontSize: '0.86rem', marginTop: '0.5rem' }}>
              {PROFILE.roleLine} · {PROFILE.location}
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hero-socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href="#contact"
              className="icon-pill"
              aria-label="Go to contact form"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {PROFILE.fullName}. All rights reserved.</span>
          <span>Built with React · Vite · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
