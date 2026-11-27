import React, { useState } from 'react';
import { FolderGit2, Cpu, Award, ArrowUpRight, Brain, Code2, Sparkles, ShieldCheck, ExternalLink } from 'lucide-react';
import { projects, skillCategories, certifications } from '../data/portfolioData';
import { TechLogo } from './TechLogos';
import ProjectModal from './ProjectModal';

const tabs = [
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Tech Stack', icon: Cpu },
  { id: 'certificates', label: 'Certificates', icon: Award },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const allSkills = skillCategories.flatMap((c) => c.skills);

  return (
    <section id="Portfolio" className="portfolio-root-section">
      <div className="portfolio-container-inner">
        <h2 className="section-display-title">Portfolio</h2>

        {/* Tab Bar matching alfari.my.id */}
        <div className="portfolio-tab-bar" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`portfolio-tab-btn${isActive ? ' is-active' : ''}`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Projects */}
        {activeTab === 'projects' && (
          <div className="portfolio-cards-grid">
            {projects.map((project) => {
              const isML = project.category === 'Machine Learning';
              const isAR = project.category === 'Web & Interactive';
              const Icon = isML ? Brain : isAR ? Sparkles : Code2;

              return (
                <div
                  key={project.id}
                  className="portfolio-project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="portfolio-card-thumbnail">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="portfolio-card-cover-img"
                        loading="lazy"
                      />
                    ) : (
                      <Icon size={46} strokeWidth={1.3} style={{ color: '#60a5fa', opacity: 0.75 }} />
                    )}
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: '#93c5fd',
                        background: 'rgba(5, 8, 19, 0.85)',
                        border: '1px solid rgba(44, 103, 237, 0.35)',
                        borderRadius: 999,
                        padding: '3px 10px',
                        backdropFilter: 'blur(6px)',
                        zIndex: 2,
                      }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div className="portfolio-card-body">
                    <h3 className="portfolio-card-title">{project.title}</h3>
                    <p className="portfolio-card-desc">{project.shortDesc}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                      {project.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: '#cbd5e1',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 999,
                            padding: '3px 10px',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button type="button" className="portfolio-details-btn">
                      <span>Details</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Tech Stack / Skills */}
        {activeTab === 'skills' && (
          <div className="portfolio-skills-grid">
            {allSkills.map((skill) => (
              <div key={skill.name} className="portfolio-skill-card">
                <div className="portfolio-skill-card-content">
                  <div className="portfolio-skill-mark">
                    <TechLogo name={skill.name} size={44} />
                  </div>
                  <p className="portfolio-skill-name">{skill.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Certificates */}
        {activeTab === 'certificates' && (
          <div className="portfolio-certificates-grid">
            {certifications.map((cert) => (
              <div key={cert.id} className="portfolio-cert-card" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Certificate Image Thumbnail */}
                {cert.image && (
                  <div
                    style={{
                      width: '100%',
                      height: 180,
                      borderRadius: 14,
                      overflow: 'hidden',
                      marginBottom: 16,
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: '#070d1d',
                      position: 'relative',
                      cursor: 'pointer',
                    }}
                    onClick={() => window.open(cert.image, '_blank')}
                    title="Click to view full certificate"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#60a5fa' }}>
                    ID: {cert.credentialId}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: '#34d399',
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.25)',
                      borderRadius: 999,
                      padding: '3px 8px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <ShieldCheck size={12} /> Verified
                  </span>
                </div>

                <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 750, margin: '0 0 6px', lineHeight: 1.35 }}>
                  {cert.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#94a3b8', margin: '0 0 10px' }}>
                  Issued by {cert.issuer} • {cert.issueDate}
                </p>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.55, margin: '0 0 14px' }}>
                  {cert.topic}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                  {cert.skillsGained.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        color: '#cbd5e1',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 999,
                        padding: '2px 8px',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: '#60a5fa',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      textDecoration: 'none',
                      marginTop: 'auto',
                      paddingTop: 10,
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#93c5fd')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#60a5fa')}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </div>
    </section>
  );
}
