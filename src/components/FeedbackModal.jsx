import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import './FeedbackModal.css';

const FeedbackModal = ({ type, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    heading: '',
    details: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'contactNumber') {
      if (value.length > 0 && !value.startsWith('+91')) {
        value = '+91 ' + value.replace(/^\+?91?\s?/, '');
      }
    }
    setFormData({ ...formData, [name]: value });
  };

  const isFormValid = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.heading.trim() || !formData.details.trim()) {
      return false;
    }
    if (type === 'idea' || formData.contactNumber.trim() !== '') {
      const phoneRegex = /^\+91[\s-]?\d{10}$/;
      return phoneRegex.test(formData.contactNumber.trim());
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingFeedback = JSON.parse(localStorage.getItem('cinematesFeedback') || '[]');
    const newFeedback = {
      ...formData,
      type,
      id: Date.now(),
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    const updatedFeedback = [...existingFeedback, newFeedback];
    localStorage.setItem('cinematesFeedback', JSON.stringify(updatedFeedback));
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (submitted) {
    return ReactDOM.createPortal(
      <div className="feedback-modal-overlay" onClick={onClose}>
        <div className="feedback-modal-content glass-card intro-fade" onClick={e => e.stopPropagation()}>
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3 className="neon-text">Thank You!</h3>
            <p>Your {type === 'idea' ? 'Pitch' : type === 'suggestion' ? 'Feedback' : 'Report'} has been submitted successfully.</p>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  return ReactDOM.createPortal(
    <div className="feedback-modal-overlay" onClick={onClose}>
      <div className="feedback-modal-content glass-card intro-fade" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <div className="feedback-modal-header">
          <h2 className="neon-text">
            {type === 'idea' ? 'Pitch a Story' : type === 'suggestion' ? 'Share your Feedback' : 'Report a Scene Error'}
          </h2>
          <p>
            {type === 'idea' ? 'Tell us your visionary film concept. We will reach out to you!' : type === 'suggestion' ? 'Every critic matters. Tell us how we can improve.' : 'Let us know the technical issue you are facing.'}
          </p>
        </div>
        
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group-row">
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label>Contact Number {type === 'idea' ? '(Required)' : ''}</label>
              <input 
                type="tel" 
                name="contactNumber" 
                value={formData.contactNumber} 
                onChange={handleChange} 
                required={type === 'idea'}
                placeholder="+91 9876543210"
                pattern="^\+91[\s-]?\d{10}$"
                title="Phone number must start with +91 followed by 10 digits"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>{type === 'idea' ? 'Concept Title' : type === 'suggestion' ? 'Feedback Summary' : 'Issue Subject'}</label>
            <input 
              type="text" 
              name="heading" 
              value={formData.heading} 
              onChange={handleChange} 
              required 
              placeholder="Brief summary"
            />
          </div>
          
          <div className="form-group">
            <label>Detailed Information</label>
            <textarea 
              name="details" 
              value={formData.details} 
              onChange={handleChange} 
              required 
              placeholder={type === 'idea' ? "Describe your vision and requirements..." : type === 'suggestion' ? "Tell us your thoughts..." : "What happened and how can we reproduce it?"}
              rows="5"
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn" disabled={!isFormValid()}>
            Submit {type === 'idea' ? 'Pitch' : type === 'suggestion' ? 'Feedback' : 'Report'}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
};
export default FeedbackModal;
