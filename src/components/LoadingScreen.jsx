import React from 'react';
import logo from '../assets/logo.png';
import './LoadingScreen.css';

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="loading-bg-video"
      >
        <source src="/Empty_Theater_Lights_Fade.mp4" type="video/mp4" />
      </video>
      <div className="loader-content">
        <div className="doodle-container">
          {/* We will use the generated doodle image here */}
          <img src={logo} alt="Cinemates Logo" className="floating-doodle" loading="lazy" />
        </div>
        <div className="loading-text neon-text">Cinemates is Setting the Stage...</div>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
