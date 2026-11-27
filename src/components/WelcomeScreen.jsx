import React, { useEffect, useState } from 'react';

export default function WelcomeScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setLeaving(true);
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 6;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setLeaving(true);
          setTimeout(onComplete, 700);
        }, 250);
      } else {
        setProgress(current);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`welcome-screen-root${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="welcome-loader">
        <div className="welcome-loader-number">
          {String(progress).padStart(2, '0')}<span>%</span>
        </div>
        <div className="welcome-progress-track">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="welcome-loader-count">Ari Nugroho — Portfolio</div>
      </div>
    </div>
  );
}
