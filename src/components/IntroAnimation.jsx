import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import './IntroAnimation.css';

const IntroAnimation = ({ onComplete }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasPlayed = localStorage.getItem('introPlayed');
    if (!hasPlayed) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        localStorage.setItem('introPlayed', 'true');
        onComplete();
      }, 3500); // Intro duration
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [onComplete]);

  if (!show) return null;

  return (
    <div className="intro-animation">
      <div className="curtain-left"></div>
      <div className="curtain-right"></div>
      <div className="intro-content">
        <img src={logo} alt="Cinemates Logo" className="intro-logo-img" loading="lazy" />
        <p className="intro-tagline">Social Film Discovery</p>
      </div>
    </div>
  );
};

export default IntroAnimation;
