import React, { useState } from 'react';
import { Github, Linkedin, Send, ArrowUpRight, Copy, Check } from 'lucide-react';
import { personalInfo, contactInfo } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.linkedin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <section id="Contact" className="contact-root-section">
      <div className="contact-container-inner">
        <h2 className="section-display-title">Contact</h2>

        <div className="contact-layout">
          {/* Left Panel: Message Form */}
          <div className="contact-panel">
            <h3 className="contact-section-title">{contactInfo.headline}</h3>
            <p className="contact-panel-intro">{contactInfo.subheadline}</p>

            <form onSubmit={handleSubmit} className="contact-actual-form">
              <div className="contact-form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  required
                  placeholder="Tell me about your project, internship, or collaboration..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Right Panel: Find Me & Opportunities */}
          <div className="contact-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 className="contact-section-title">Connect With Me</h3>
              <p className="contact-panel-intro">
                Open to Machine Learning / AI Engineer internships, research collaborations,
                and software development roles.
              </p>

              <div className="contact-social-grid">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-card"
                >
                  <div className="contact-social-icon-box">
                    <Github size={24} style={{ color: '#f0f6fc' }} />
                  </div>
                  <div className="contact-social-text">
                    <span className="contact-social-label">GitHub</span>
                    <span className="contact-social-sub">github.com/ari5nugroho</span>
                  </div>
                  <ArrowUpRight size={18} className="contact-social-arrow" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-card"
                >
                  <div className="contact-social-icon-box">
                    <Linkedin size={24} style={{ color: '#38bdf8' }} />
                  </div>
                  <div className="contact-social-text">
                    <span className="contact-social-label">LinkedIn</span>
                    <span className="contact-social-sub">Ari Nugroho</span>
                  </div>
                  <ArrowUpRight size={18} className="contact-social-arrow" />
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                style={{
                  width: '100%',
                  marginTop: 18,
                  padding: '12px 16px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  fontSize: '0.84rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {copied ? (
                  <>
                    <Check size={15} style={{ color: '#34d399' }} />
                    <span style={{ color: '#34d399' }}>Copied LinkedIn URL!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    <span>Copy LinkedIn Profile URL</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-find-me">
              <h3>Roles &amp; Interests</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {contactInfo.rolesOpen.map((role) => (
                  <span
                    key={role}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: '#cbd5e1',
                      background: 'rgba(44,103,237,0.12)',
                      border: '1px solid rgba(44,103,237,0.3)',
                      borderRadius: 999,
                      padding: '6px 12px',
                    }}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
