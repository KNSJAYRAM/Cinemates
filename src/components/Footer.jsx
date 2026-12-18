import React from 'react';
import { useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const { pathname } = useLocation();
  if (pathname === '/filmgala') return null;
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-logo neon-text">Cinemates</div>
        <div className="social-links">
          <a href="https://www.instagram.com/cinemates.srmap?igsh=NGQzd2N4cWw0czQ4" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-instagram"></i></a>
          <a href="https://youtube.com/@cinematessrmap?si=cgYGIUZ98HyG0cyx" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-youtube"></i></a>
          <a href="https://chat.whatsapp.com/DrNjqSyGtqVFz6IooBaebd" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-whatsapp"></i></a>
        </div>
        <p className="copyright">&copy; 2026 Cinemates. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
