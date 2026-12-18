import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import FeedbackModal from './FeedbackModal';
import './FloatingSupportBtn.css';

const FloatingSupportBtn = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState(null);

  const toggleMenu = () => {
    if (feedbackType) {
      setFeedbackType(null);
    } else {
      setIsOpen(!isOpen);
    }
  };

  const handleOptionClick = (type) => {
    setFeedbackType(type);
    setIsOpen(false);
  };

  return createPortal(
    <>
      <div className={`floating-support-container ${isOpen ? 'active' : ''}`}>
        
        {/* Expanded Menu Options */}
        <div className="support-options">
          <button 
            className="support-option-btn suggestion-btn"
            onClick={() => handleOptionClick('suggestion')}
            title="Suggest a Feature"
          >
            <span className="option-icon">💡</span>
            <span className="option-label">Idea</span>
          </button>
          
          <button 
            className="support-option-btn ticket-btn"
            onClick={() => handleOptionClick('ticket')}
            title="Raise a Ticket"
          >
            <span className="option-icon">🎟️</span>
            <span className="option-label">Ticket</span>
          </button>
        </div>

        {/* Main Floating Button */}
        <button className="floating-main-btn glass-card" onClick={toggleMenu}>
          <div className="icon-container">
            {isOpen || feedbackType ? (
              <i className="fas fa-times"></i>
            ) : (
             <i className="fas fa-life-ring"></i>
            )}
          </div>
        </button>
      </div>

      {/* Render the FeedbackModal when a type is selected */}
      {feedbackType && (
        <FeedbackModal 
          type={feedbackType} 
          onClose={() => setFeedbackType(null)} 
        />
      )}
    </>,
    document.body
  );
};

export default FloatingSupportBtn;
