import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

const meteors = [
  { id: 1, top: '8%', left: '12%', duration: '8s', delay: '0s' },
  { id: 2, top: '22%', left: '48%', duration: '10s', delay: '2.5s' },
  { id: 3, top: '5%', left: '72%', duration: '7s', delay: '5s' },
  { id: 4, top: '38%', left: '24%', duration: '11s', delay: '7.5s' },
  { id: 5, top: '16%', left: '85%', duration: '9s', delay: '3.5s' },
];

export default function App() {
  const [introFinished, setIntroFinished] = useState(
    () => sessionStorage.getItem('ari-portfolio-intro') === 'true'
  );

  const handleIntroComplete = () => {
    sessionStorage.setItem('ari-portfolio-intro', 'true');
    setIntroFinished(true);
  };

  return (
    <div className="home-page-container">
      {/* Ambient Orbs */}
      <div className="gsap-ambient" aria-hidden="true">
        <span className="gsap-ambient-orb gsap-ambient-orb-one" />
        <span className="gsap-ambient-orb gsap-ambient-orb-two" />
        <span className="gsap-ambient-orb gsap-ambient-orb-three" />
      </div>

      {/* Meteor Background */}
      <div className="meteor-background" aria-hidden="true">
        {meteors.map((m) => (
          <span
            key={m.id}
            className="meteor"
            style={{
              '--meteor-top': m.top,
              '--meteor-left': m.left,
              '--meteor-duration': m.duration,
              '--meteor-delay': m.delay,
            }}
          />
        ))}
      </div>

      <div className="home-ui-scale">
        {!introFinished && <WelcomeScreen onComplete={handleIntroComplete} />}
        <Navbar />
        <main>
          <Hero />
          <About />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
