import React, { useState } from 'react';
import './MailSection.css';

const MailSection = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formsubmit.co/ajax/club.cinemates@srmap.edu.in", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.get("name"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          _subject: "New Contact Form Submission from Cinemates Website"
        })
      });

      const data = await response.json();

      if (data.success === "true" || response.ok) {
        setStatus('success');
        e.target.reset();
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      } else {
        console.error("FormSubmit error:", data);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="mail-section" id="contact">
      <div className="mail-heading-container">
        <h2 className="mail-heading">
          Get <span className="text-accent-blue">in</span> <span className="text-accent-red">Touch</span>
        </h2>
        <p className="mail-subtitle">Have questions? Reach out to us directly or visit our campus. We're here to help!</p>
      </div>
      
      <div className="mail-container">
        
        {/* Left Column: Contact Form */}
        <div className="mail-form-card glass-card-solid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                placeholder="John Doe" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject"
                name="subject"
                placeholder="Event Inquiry" 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message"
                name="message"
                placeholder="How can we help you?" 
                rows="5" 
                required
              ></textarea>
            </div>
            
            <button type="submit" className="send-btn" disabled={status === 'loading'}>
              <i className="fas fa-paper-plane"></i>
              <span className="btn-text">
                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent!' : status === 'error' ? 'Failed to Send' : 'Send Message'}
              </span>
            </button>
          </form>
        </div>

        {/* Right Column: Embedded Map */}
        <div className="mail-map-card">
          <div className="map-wrapper">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.650228399589!2d80.50523287514337!3d16.46488238427503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f253b87d44b3%3A0x591c2967f32abc19!2sSRM%20University%20AP!5e0!3m2!1sen!2sin!4v1741326442000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
               allowFullScreen="" 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="SRM University Area">
             </iframe>
             
             {/* Floating Info Card */}
             <div className="embedded-info-card">
                <div className="embedded-info-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="embedded-info-content">
                  <h3>SRM University AP</h3>
                  <p>Mangalagiri Neerukonda Tadikonda Rd, Andhra Pradesh 522502</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MailSection;
