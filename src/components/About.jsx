import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="About" className="about-root-section">
      <h2 className="section-display-title">About Me</h2>

      <div className="about-container-inner">
        {/* Left Column: Greeting & CTAs */}
        <div className="about-intro">
          <h3 className="about-title">
            <span className="about-title-greeting">Hello, I'm</span>
            <span>Ari Nugroho.</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <a
              href="#Portfolio"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('Portfolio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="about-action about-action-primary"
            >
              <span>Explore Portfolio</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="about-action about-action-secondary"
            >
              <span>GitHub Profile</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Center Column: Portrait Stage */}
        <div className="about-portrait-stage">
          <div className="about-portrait-glow" />
          <div className="about-portrait-frame">
            <img src={personalInfo.avatar} alt={personalInfo.name} loading="lazy" />
          </div>
        </div>

        {/* Right Column: Bio */}
        <div className="about-bio">
          <p>
            I am an <strong>Informatics student</strong> focused on <strong>Machine Learning</strong>,{' '}
            <strong>Data Science</strong>, and <strong>Web Application Engineering</strong>.
          </p>
          <p>
            I have hands-on experience building ML classification pipelines using{' '}
            <strong>Python</strong> and <strong>Google Colab</strong>, as well as developing
            web applications with <strong>React</strong> and <strong>Laravel</strong>.
          </p>
          <p>
            I enjoy turning raw data into meaningful insights and applying technology to build
            practical, real-world solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
