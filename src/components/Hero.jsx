import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import LanyardCard from './LanyardCard';

const roles = [
  'Machine Learning / AI Engineer',
  'Data Science Practitioner',
  'Full-Stack Web Developer',
  'Informatics Student',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 35 : 65;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="Home" className="hero-root-section">
      <div className="hero-container-inner">
        <div className="hero-text-col">
          <div className="hero-status-pill">
            <span className="hero-status-dot" />
            <span className="hero-status-label">{personalInfo.status}</span>
          </div>

          <div className="hero-heading-group">
            <h1 className="hero-h1-gradient">Ari Nugroho</h1>
            <h2 className="hero-h1-white">ML / AI Engineer</h2>
          </div>

          <div className="hero-typewriter-row">
            <span className="hero-typewriter-text">{displayText}</span>
            <span className="hero-typewriter-cursor" />
          </div>

          <p className="hero-description-copy">
            "{personalInfo.tagline}" — Informatics student building predictive machine learning models
            in Python and practical web applications using React and Laravel.
          </p>

          <div className="hero-action-row">
            <a
              href="#Portfolio"
              onClick={(e) => scrollTo(e, 'Portfolio')}
              className="hero-btn-primary"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="#Contact"
              onClick={(e) => scrollTo(e, 'Contact')}
              className="hero-btn-secondary"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-find-me-wrap">
            <span className="hero-find-me-label">Find Me</span>
            <div className="hero-social-buttons">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-icon-btn"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-lanyard-col">
          <LanyardCard />
        </div>
      </div>
    </section>
  );
}
