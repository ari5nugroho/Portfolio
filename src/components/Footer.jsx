import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });

  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="footer-top-row">
          <div className="footer-brand-wrap">
            <div className="footer-logo">
              <img src="/favicon.png" alt="Logo" style={{ width: 22, height: 22, objectFit: 'contain' }} />
              <span className="footer-brand-title">Ari Nugroho</span>
            </div>
            <p className="footer-tagline">
              Turning data into insights and ideas into practical solutions. Machine Learning / AI
              Engineer &amp; Web Developer.
            </p>
          </div>

          <div className="footer-nav-col">
            <span className="footer-col-heading">Navigation</span>
            <div className="footer-links-list">
              <a href="#Home">Home</a>
              <a href="#About">About</a>
              <a href="#Portfolio">Portfolio</a>
              <a href="#Contact">Contact</a>
            </div>
          </div>

          <div className="footer-nav-col">
            <span className="footer-col-heading">Connect</span>
            <div className="footer-social-row">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" title="GitHub">
                <Github size={16} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Ari Nugroho. All rights reserved.
          </p>
          <button type="button" className="footer-back-to-top" onClick={scrollTop}>
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
