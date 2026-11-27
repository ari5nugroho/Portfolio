import React from 'react';

export function TechLogo({ name, size = 32, className = '' }) {
  const norm = (name || '').toLowerCase().trim();

  // Official & high-fidelity vector icons
  if (norm.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <linearGradient id="py-a" x1="72.6" y1="113.8" x2="22.9" y2="64.1" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#387eb8" />
          <stop offset="1" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="py-b" x1="105.1" y1="63.9" x2="55.4" y2="14.2" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe052" />
          <stop offset="1" stopColor="#ffc331" />
        </linearGradient>
        <path fill="url(#py-a)" d="M63.3 12.8c-27 0-25.3 11.7-25.3 11.7l.1 12.1h25.7v3.7H29.1S12.8 38.5 12.8 65.2s14.3 26 14.3 26h8.5v-12.2s-.5-14.3 14.1-14.3h24.3s13.4.2 13.4-13V26.4s1.7-13.6-24.1-13.6zm-13.8 8.1c2.6 0 4.7 2.1 4.7 4.7 0 2.6-2.1 4.7-4.7 4.7s-4.7-2.1-4.7-4.7c0-2.6 2.1-4.7 4.7-4.7z"/>
        <path fill="url(#py-b)" d="M64.7 115.2c27 0 25.3-11.7 25.3-11.7l-.1-12.1H64.2v-3.7h34.7s16.3 1.8 16.3-24.9-14.3-26-14.3-26h-8.5v12.2s.5 14.3-14.1 14.3H54s-13.4-.2-13.4 13v25.2s-1.7 13.7 24.1 13.7zm13.8-8.1c-2.6 0-4.7-2.1-4.7-4.7 0-2.6 2.1-4.7 4.7-4.7s4.7 2.1 4.7 4.7c0 2.6-2.1 4.7-4.7 4.7z"/>
      </svg>
    );
  }

  if (norm.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className}>
        <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    );
  }

  if (norm.includes('javascript') || norm === 'js') {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="16" fill="#f7df1e"/>
        <path fill="#000000" d="M34.8 107.5c2.4 1.4 5.3 2.5 8.6 2.5 7.8 0 12.8-3.9 12.8-14.3V44.2h-13.3v51.2c0 5-2.2 7-6.2 7-1.9 0-3.6-.5-4.7-1.2l2.8 6.3zm41.6-.2c4.4 2.5 9.8 4.2 16.2 4.2 13.8 0 21.6-7.3 21.6-18.3 0-10.1-6.1-14.9-15.5-19.1-6.6-2.9-10.2-5.4-10.2-10 0-4.3 3.5-7.4 9.4-7.4 4.5 0 8 1.4 10.4 2.8l3.1-6.7c-2.9-1.6-7.4-2.8-13.3-2.8-12.8 0-20.7 7.7-20.7 17.5 0 9.7 6.4 14.8 15.8 19 6.8 3.1 10.3 5.9 10.3 10.5 0 5-4.3 8.3-10.8 8.3-5.8 0-10.5-2-13.5-3.8l-3.5 6.6z"/>
      </svg>
    );
  }

  if (norm.includes('laravel')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#FF2D20" d="M125.7 32.5c-.3-.8-.9-1.5-1.7-1.9l-30.8-18c-1.4-.8-3.1-.8-4.5 0L64.4 27.2l-24.3-14.2c-1.4-.8-3.1-.8-4.5 0L4.8 31c-1.1.6-1.8 1.8-1.8 3v35.7c0 1.2.7 2.4 1.8 3l30.8 18c.7.4 1.5.6 2.3.6s1.6-.2 2.3-.6l24.3-14.2 24.3 14.2c.7.4 1.5.6 2.3.6.8 0 1.6-.2 2.3-.6l30.8-18c1.1-.6 1.8-1.8 1.8-3V33.7c0-.4-.1-.8-.2-1.2zm-35.3 48.6l-22.1-12.9V42.6l22.1 12.9v25.6zm-26.6-15.5l-22.1 12.9V52.9l22.1-12.9v25.6zm-4.5-28.2L37.2 24.5l22.1-12.9 22.1 12.9-22.1 12.9zm-49.8 41V52.9l22.1 12.9v25.5L9.5 78.4zm26.6-15.5L14 50l22.1-12.9 22.1 12.9-22.1 12.9zm57.7 15.5l-22.1-12.9V52.9l22.1-12.9v25.5l-.1 12.9zm22.1-12.9l-22.1 12.9V65.8l22.1-12.9v25.5z"/>
      </svg>
    );
  }

  if (norm === 'php') {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <ellipse cx="64" cy="64" rx="60" ry="34" fill="#777BB4"/>
        <path fill="#FFFFFF" d="M33 76.5h8.2l3.4-18.7h8.1c3.8 0 6.6.9 8.2 2.7s2.1 4.5 1.4 8.2c-.8 4.3-2.7 7.4-5.6 9.4-2.9 1.9-6.9 2.9-12 2.9h-8.8l-2.9 16H33l3-20.5zm13.1-4.7h3.8c2.4 0 4.1-.4 5-1.2.9-.8 1.5-2.2 1.8-4.1.3-1.8.1-3.1-.7-3.9s-2.3-1.2-4.5-1.2h-3.9l-1.5 10.4zm23.6 25.2l7.7-42.5h8.2l-3.3 18.2h9.2l3.3-18.2h8.2l-7.7 42.5h-8.2l3.6-19.8h-9.2l-3.6 19.8h-8.2zm28.7-20.5h8.2l3.4-18.7h8.1c3.8 0 6.6.9 8.2 2.7s2.1 4.5 1.4 8.2c-.8 4.3-2.7 7.4-5.6 9.4-2.9 1.9-6.9 2.9-12 2.9H99l-2.9 16h-7.7l3-20.5zm13.1-4.7h3.8c2.4 0 4.1-.4 5-1.2.9-.8 1.5-2.2 1.8-4.1.3-1.8.1-3.1-.7-3.9s-2.3-1.2-4.5-1.2h-3.9l-1.5 10.4z"/>
      </svg>
    );
  }

  if (norm.includes('mysql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#00758F" d="M117.8 77.5c-4.4-15.6-21.7-27.4-36.2-27.4-2.7 0-5.1.4-7.2 1.1-7.8-13.6-22-22.3-37.4-22.3-19.8 0-36.5 14.5-37 34.6-.2 9.5 3.3 18.4 9.9 24.9 3.5 3.5 8 6.1 13.1 7.4-3.1 1.4-6.4 2.1-9.9 2.1-3.7 0-7.3-.8-10.4-2.3l-2.7 8.2c4.1 1.9 8.6 3 13.3 3 8.3 0 16.1-3.4 21.6-9.1 4.3 1.3 8.8 2 13.5 2 17.6 0 33.3-9.9 39.8-24.8 3.5-.8 7.3-1.3 11-1.3 6.9 0 14 1.7 18.6 5.8v-6.5z"/>
        <path fill="#F29111" d="M80.2 60.5c-2.3.8-4.8 1.2-7.3 1.2-7.2 0-13.6-3.4-17.7-8.8 3.9-3.2 8.9-5.1 14.4-5.1 3.5 0 6.9.8 10 2.2.3 3.6.5 7.1.6 10.5z"/>
      </svg>
    );
  }

  if (norm.includes('git') && !norm.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#F05032" d="M124.7 57.3L70.7 3.3c-4.4-4.4-11.5-4.4-15.9 0L39.2 18.9l20.1 20.1c4.7-1.6 10.2-.5 13.9 3.2 3.7 3.7 4.8 9.2 3.2 13.9l19.4 19.4c4.7-1.6 10.2-.5 13.9 3.2 5.3 5.3 5.3 13.9 0 19.2s-13.9 5.3-19.2 0c-4-4-5-9.8-3.1-14.7L68.8 64.6v33.8c1.3.8 2.5 1.9 3.5 2.9 5.3 5.3 5.3 13.9 0 19.2s-13.9 5.3-19.2 0-5.3-13.9 0-19.2c1.4-1.4 3-2.4 4.8-3.1V63.8c-1.8-.7-3.4-1.7-4.8-3.1-4-4-5-9.8-3.1-14.7L29.9 25.9 3.3 52.5c-4.4 4.4-4.4 11.5 0 15.9l54 54c4.4 4.4 11.5 4.4 15.9 0l51.5-51.5c4.4-4.4 4.4-11.5 0-13.6z"/>
      </svg>
    );
  }

  if (norm.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 98 96" className={className}>
        <path fillRule="evenodd" clipRule="evenodd" fill="#ffffff" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
      </svg>
    );
  }

  if (norm.includes('scikit')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="20" fill="#20293a"/>
        <path fill="#F89939" d="M38 78c-12 0-20-8-20-20s8-20 20-20c8 0 15 4 18 10l-9 5c-2-4-5-6-9-6-7 0-11 5-11 11s4 11 11 11c4 0 7-2 9-6l9 5c-3 6-10 10-18 10z"/>
        <path fill="#3B99D4" d="M72 76l-9-9 9-9 7 7-7 11zm18-38h9v40h-9V38zm18 0h9v40h-9V38z"/>
      </svg>
    );
  }

  if (norm.includes('pandas')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="20" fill="#130754"/>
        <path fill="#FF4B4B" d="M34 32h14v64H34z"/>
        <path fill="#1A98FF" d="M57 48h14v48H57z"/>
        <path fill="#FFA500" d="M80 32h14v64H80z"/>
      </svg>
    );
  }

  if (norm.includes('colab')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#F9AB00" d="M64 26c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32S81.7 26 64 26zm0 46c-7.7 0-14-6.3-14-14s6.3-14 14-14 14 6.3 14 14-6.3 14-14 14z"/>
        <path fill="#E37400" d="M96 58c0 17.7-14.3 32-32 32V26c17.7 0 32 14.3 32 32z"/>
      </svg>
    );
  }

  if (norm.includes('jupyter')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#F37626" d="M64 22c-27.6 0-50 10.7-50 24s22.4 24 50 24 50-10.7 50-24-22.4-24-50-24zm0 38c-21 0-38-6.3-38-14s17-14 38-14 38 6.3 38 14-17 14-38 14z"/>
        <path fill="#F37626" d="M64 58c-27.6 0-50 10.7-50 24s22.4 24 50 24 50-10.7 50-24-22.4-24-50-24zm0 38c-21 0-38-6.3-38-14s17-14 38-14 38 6.3 38 14-17 14-38 14z"/>
        <circle cx="94" cy="34" r="6" fill="#9E9E9E"/>
        <circle cx="34" cy="94" r="8" fill="#9E9E9E"/>
      </svg>
    );
  }

  if (norm.includes('code') || norm.includes('vs code') || norm.includes('vscode')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#0065A9" d="M96.7 122.9l24-11.6c3.2-1.6 5.3-4.8 5.3-8.4V25.1c0-3.6-2.1-6.8-5.3-8.4l-24-11.6c-2.4-1.2-5.3-.9-7.4.7L42.2 44.5 22.9 29.8c-2-1.5-4.8-1.7-7-.4L2.6 37.6C.9 38.6 0 40.3 0 42.2c0 1.2.5 2.4 1.4 3.2L20.6 64 1.4 78.6c-.9.8-1.4 2-1.4 3.2 0 1.9.9 3.6 2.6 4.6l13.3 8.2c2.2 1.3 5 1.1 7-.4l19.3-14.7 47.1 38.7c1.3 1.1 3 1.7 4.7 1.7 1 0 1.9-.3 2.7-.7z"/>
        <path fill="#007ACC" d="M96.7 122.9l-54.5-44.1 47.1-38.7L96.7 122.9z"/>
        <path fill="#1F9CF0" d="M120.7 111.3l-24 11.6V5.1l24 11.6c3.2 1.6 5.3 4.8 5.3 8.4v77.8c0 3.6-2.1 6.8-5.3 8.4z"/>
      </svg>
    );
  }

  if (norm.includes('vite')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <linearGradient id="vite-a" x1="16.5" y1="21.5" x2="84.6" y2="123" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#41D1FF" />
          <stop offset="100%" stopColor="#BD34FE" />
        </linearGradient>
        <path fill="url(#vite-a)" d="M121.7 18.2L68 119.7c-1.6 3-6 3-7.6 0L5.9 18.2c-1.8-3.3.9-7.3 4.6-6.7l54.2 8.7 52.4-8.7c3.7-.6 6.4 3.4 4.6 6.7z"/>
        <path fill="#FFD427" d="M72.3 8.7l-35.8 44.5 25.5-2.2-12.8 33.6 39.5-47.5-24.8 2.3 8.4-30.7z"/>
      </svg>
    );
  }

  if (norm.includes('tailwind')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#38BDF8" d="M64 32c-17.6 0-26.4 8.8-26.4 26.4 4.4-6.6 9.9-10.3 16.5-11 7.7-.9 13.2 4.7 19.3 10.9 9.9 10.1 21.4 21.7 46.6 21.7 17.6 0 26.4-8.8 26.4-26.4-4.4 6.6-9.9 10.3-16.5 11-7.7.9-13.2-4.7-19.3-10.9C99.7 44.6 88.2 33 64 33v-1zm-48 32C-.4 64-9.2 72.8-9.2 90.4c4.4-6.6 9.9-10.3 16.5-11 7.7-.9 13.2 4.7 19.3 10.9 9.9 10.1 21.4 21.7 46.6 21.7 17.6 0 26.4-8.8 26.4-26.4-4.4 6.6-9.9 10.3-16.5 11-7.7.9-13.2-4.7-19.3-10.9C52.7 76.6 41.2 65 17 65l-1-1z"/>
      </svg>
    );
  }

  // Machine Learning / AI / Random Forest / Data Science
  if (norm.includes('random forest') || norm.includes('forest')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2L8 8h3v4h2V8h3z"/>
        <path d="M6 10L3 15h2v5h2v-5h2z"/>
        <path d="M18 10l-3 5h2v5h2v-5h2z"/>
      </svg>
    );
  }

  if (norm.includes('machine learning') || norm.includes('ai') || norm.includes('model')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z"/>
        <path d="M6 10a6 6 0 0 0 12 0"/>
        <path d="M12 15v7"/>
        <path d="M8 22h8"/>
        <circle cx="12" cy="6" r="1.5" fill="#818cf8"/>
        <circle cx="5" cy="12" r="2" fill="#818cf8"/>
        <circle cx="19" cy="12" r="2" fill="#818cf8"/>
      </svg>
    );
  }

  if (norm.includes('classification')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2" fill="#38bdf8"/>
        <line x1="12" y1="2" x2="12" y2="4"/>
        <line x1="12" y1="20" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="4" y2="12"/>
        <line x1="20" y1="12" x2="22" y2="12"/>
      </svg>
    );
  }

  if (norm.includes('eda') || norm.includes('exploratory') || norm.includes('analysis')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
        <circle cx="18" cy="8" r="2" fill="#fbbf24"/>
        <circle cx="12" cy="2" r="2" fill="#fbbf24"/>
        <circle cx="6" cy="12" r="2" fill="#fbbf24"/>
        <path d="M6 12l6-10 6 6"/>
      </svg>
    );
  }

  if (norm.includes('preprocessing') || norm.includes('pipeline')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
      </svg>
    );
  }

  if (norm.includes('api') || norm.includes('rest')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
        <line x1="6" y1="6" x2="6.01" y2="6"/>
        <line x1="6" y1="18" x2="6.01" y2="18"/>
      </svg>
    );
  }

  if (norm.includes('ar') || norm.includes('webar') || norm.includes('3d')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
        <path d="m3.3 7 8.7 5 8.7-5"/>
        <path d="M12 22V12"/>
      </svg>
    );
  }

  // Default fallback icon
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: 'rgba(56, 189, 248, 0.12)',
        border: '1px solid rgba(56, 189, 248, 0.28)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#38bdf8',
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: '0.75rem',
      }}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}
