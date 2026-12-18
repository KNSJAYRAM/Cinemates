import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './ClickEffect.css';

function ClickEffect() {
  const [clicks, setClicks] = useState([]);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Add a new click to the array with a unique ID and coordinates
      const newClick = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      };
      
      setClicks(prev => [...prev, newClick]);

      // Remove the click after the animation completes (600ms)
      setTimeout(() => {
        setClicks(prev => prev.filter(click => click.id !== newClick.id));
      }, 600);
    };

    window.addEventListener('mousedown', handleGlobalClick, true);
    return () => window.removeEventListener('mousedown', handleGlobalClick, true);
  }, []);

  // Use a portal to render at the document root to bypass all z-index stacking contexts
  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="liquid-filter">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" result="liquid" />
          <feBlend in="SourceGraphic" in2="liquid" />
        </filter>
      </svg>
      <div className="click-effect-container">
        {clicks.map(click => (
          <div 
            key={click.id} 
            className="click-ripple"
            style={{ left: click.x, top: click.y }}
          >
            <div className="liquid-drop"></div>
            <div className="ripple-inner"></div>
          </div>
        ))}
      </div>
    </>,
    document.body
  );
}

export default ClickEffect;
