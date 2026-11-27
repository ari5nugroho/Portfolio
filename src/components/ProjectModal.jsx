import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Database, CheckCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="portfolio-modal-backdrop" onClick={onClose}>
      <div className="portfolio-modal-content" onClick={e => e.stopPropagation()}>
        <button className="portfolio-modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {project.image && (
          <div className="portfolio-modal-banner-wrap">
            <img src={project.image} alt={project.title} className="portfolio-modal-banner-img" />
          </div>
        )}

        <div className="portfolio-modal-header">
          <span className="portfolio-modal-badge">{project.category} — {project.badge}</span>
          <h3 className="portfolio-modal-title">{project.title}</h3>
        </div>

        <div className="portfolio-modal-body">
          <p className="portfolio-modal-desc">{project.fullDesc}</p>

          {project.highlights?.length > 0 && (
            <>
              <h4 className="portfolio-modal-subheading">Key Features</h4>
              <ul className="portfolio-modal-features">
                {project.highlights.map((h, i) => (
                  <li key={i}><CheckCircle size={14} style={{ color: '#60a5fa', flexShrink: 0, marginTop: 3 }} /> {h}</li>
                ))}
              </ul>
            </>
          )}

          <h4 className="portfolio-modal-subheading">Technology Stack</h4>
          <div className="portfolio-modal-tags">
            {project.technologies.map(t => (
              <span key={t} className="portfolio-modal-tag-chip">{t}</span>
            ))}
          </div>

          <div className="portfolio-modal-actions">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="portfolio-modal-btn outline">
                <Github size={16} /> Source Code <ExternalLink size={13} />
              </a>
            )}
            {project.datasetUrl && (
              <a href={project.datasetUrl} target="_blank" rel="noopener noreferrer" className="portfolio-modal-btn solid">
                <Database size={16} /> UCI Dataset <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
