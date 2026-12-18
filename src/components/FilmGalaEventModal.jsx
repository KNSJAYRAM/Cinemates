import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import './FilmGalaEventModal.css';

const FilmGalaEventModal = ({ event, onClose }) => {
  const { isAuthenticated, user } = useAuth();
  // steps: 'idle' | 'choose_type' | 'confirm' | 'processing' | 'success'
  const [step, setStep] = useState('idle');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const onKey = (e) => { 
      if (e.key === 'Escape') {
        if (step !== 'idle') setStep('idle');
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, step]);

  if (!event) return null;

  const handleRegisterClick = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to proceed with registration.');
      return;
    }
    setStep('choose_type');
  };

  const handleLinkClick = (e, url) => {
    e.preventDefault();
    toast('Redirecting to registration form...', { icon: '🚀' });
    setStep('redirecting');
    
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
      setStep('pending');
    }, 1000);
  };

  return createPortal(
    <div className="fg-modal-overlay" onClick={() => { if(step !== 'idle') setStep('idle'); else onClose(); }}>
      
      {/* Event Details Modal */}
      {step === 'idle' && (
        <div className="fg-modal" onClick={(e) => e.stopPropagation()}>
          <button className="fg-modal-close" onClick={onClose} aria-label="Close">✕</button>
          
          <div className="fg-modal-image-panel">
            <img src={event.image} alt={event.name} className="fg-modal-img" />
            <div className="fg-modal-img-overlay" />
            <div className="fg-modal-img-badge">{event.category}</div>
          </div>
          
          <div className="fg-modal-details">
            <p className="fg-modal-subtitle">{event.subtitle || event.type}</p>
            <h2 className="fg-modal-title">{event.name || event.title}</h2>
            
            <div className="fg-modal-meta">
              <div className="fg-meta-item">
                <span className="fg-meta-icon">📅</span>
                <div>
                  <span className="fg-meta-label">DATE</span>
                  <span className="fg-meta-value">{event.date}</span>
                </div>
              </div>
              <div className="fg-meta-item">
                <span className="fg-meta-icon">📍</span>
                <div>
                  <span className="fg-meta-label">VENUE</span>
                  <span className="fg-meta-value">{event.venue}</span>
                </div>
              </div>
            </div>
            
            <div className="fg-modal-divider" />
            
            <div className="fg-modal-about">
              <h4 className="fg-modal-about-heading">About the Event</h4>
              <p className="fg-modal-about-text">
                {event.description || 'Join us for this exclusive cinematic experience.'}
              </p>
            </div>
            
            {/* <button
              className="fg-modal-register-btn"
              onClick={handleRegisterClick}
            >
              REGISTER NOW <span className="fg-btn-arrow">→</span>
            </button> */}
          </div>
        </div>
      )}

      Registration Modals Overlay
      {step !== 'idle' && (
        <div className="fg-reg-popup" onClick={(e) => e.stopPropagation()}>
          <button className="fg-modal-close" onClick={() => setStep('idle')} aria-label="Close">✕</button>
          
          {step === 'choose_type' && (
            <>
              <h3 className="fg-reg-title">Choose Registration Type</h3>
              <p className="fg-reg-desc">Select your category to proceed with registration</p>
              <div className="fg-reg-buttons">
                {/* <a 
                  href="https://forms.gle/U1WDKSJtmBWL2HR29" 
                  className="fg-reg-btn srm-btn"
                  onClick={(e) => handleLinkClick(e, "https://forms.gle/U1WDKSJtmBWL2HR29")}
                >
                  🎓 SRM Students
                </a>
                <a 
                  href="https://forms.gle/WoSHiGMBHCMwch3b6" 
                  className="fg-reg-btn non-srm-btn"
                  onClick={(e) => handleLinkClick(e, "https://forms.gle/WoSHiGMBHCMwch3b6")}
                >
                  🌍 Non-SRM Students
                </a> */}
                <p style={{color: 'white', textAlign: 'center'}}>Registration has been closed.</p>
              </div>
            </>
          )}

          {step === 'redirecting' && (
            <div className="fg-reg-pending" style={{ padding: '2rem 0' }}>
               <h3 className="fg-reg-title">Opening Form...</h3>
               <p className="fg-reg-desc">Please wait while we redirect you to the official Google Form.</p>
               <span className="fg-spinner" style={{ margin: '2rem auto', display: 'block', width: '30px', height: '30px' }} />
            </div>
          )}

          {step === 'pending' && (
            <div className="fg-reg-pending">
              <h3 className="fg-reg-title">Action Required</h3>
              <p className="fg-reg-desc">
                Please complete the registration form in the newly opened tab.
                <br /><br />
                Your registration status is currently <strong>pending</strong>. It will be verified and confirmed by our team later.
              </p>
              <div className="fg-reg-buttons" style={{ marginTop: '1.5rem' }}>
                <button 
                  className="fg-reg-btn confirm-btn"
                  onClick={() => {
                    toast.success('Thank you! We will verify your submission soon.', { icon: '✅' });
                    setStep('idle');
                    onClose();
                  }}
                >
                  ☑️ I Have Completed the Form
                </button>
                <button className="fg-reg-btn cancel-btn" onClick={() => setStep('idle')}>
                  Return to Event Details
                </button>
              </div>
            </div>
          )}

        </div>
      )}
      
    </div>,
    document.body
  );
};

export default FilmGalaEventModal;
