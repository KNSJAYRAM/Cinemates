import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import './EventModal.css';

const EventModal = ({ event, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  if (!event) return null;

  const handleRegisterClick = () => {
    onClose();
    navigate(`/filmgala?openEventId=${event.id}`);
  };

  const backgroundStyle = event.image ? {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url(${event.image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  } : {};

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card intro-fade" style={backgroundStyle} onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
          <div className="modal-body">
            <div className="type-badge">{event.category || event.type}</div>
            <h2 className="neon-text">{event.name || event.title}</h2>
            
            <div className="event-meta">
              <span><i className="fas fa-calendar"></i> {event.date}</span>
              <span><i className="fas fa-map-marker-alt"></i> {event.venue}</span>
            </div>
            
            <div className="details-section">
              <h3>About the Event</h3>
              <p>{event.description || 'Join us for this exciting cinema experience.'}</p>
            </div>
            
            <div className="registration-section">
              {/* <button 
                className="book-btn" 
                onClick={handleRegisterClick} 
              >
                Register Now
              </button> */}
            </div>
          </div>
      </div>
    </div>,
    document.body
  );
};

export default EventModal;
