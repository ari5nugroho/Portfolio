import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#Home' },
  { name: 'About', href: '#About' },
  { name: 'Portfolio', href: '#Portfolio' },
  { name: 'Contact', href: '#Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => {
      const sections = navLinks.map((l) => l.name);
      const scrollPos = window.scrollY + 280;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActive(sections[i]);
          return;
        }
      }
      setActive('Home');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    if (id === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="navbar-root">
        <nav className="navbar-container">
          <div className="navbar-inner">
          <div className="navbar-links">
              {navLinks.map((link) => {
                const isActive = active === link.name;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className={`navbar-link-item${isActive ? ' is-active' : ''}`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="navbar-active-pill" />}
                  </a>
                );
              })}
            </div>

            <div className="navbar-actions">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-icon-btn"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <span className="navbar-actions-divider" />
              <a
                href="#Contact"
                onClick={(e) => handleNav(e, '#Contact')}
                className="navbar-cta-btn"
              >
                <span>Contact Me</span>
                <ArrowUpRight size={14} />
              </a>
              <button
                type="button"
                className="navbar-mobile-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div className={`navbar-mobile-menu${mobileOpen ? ' is-open' : ''}`}>
        <div className="navbar-mobile-glass">
          <div className="navbar-mobile-inner">
            {navLinks.map((link) => {
              const isActive = active === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`navbar-mobile-link${isActive ? ' is-active' : ''}`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="navbar-mobile-indicator" />}
                </a>
              );
            })}
            <div className="navbar-mobile-footer">
              <a
                href="#Contact"
                onClick={(e) => handleNav(e, '#Contact')}
                className="navbar-mobile-cta"
              >
                <span>Contact Me</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
