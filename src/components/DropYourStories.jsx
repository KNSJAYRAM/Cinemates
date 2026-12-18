import React, { useState } from 'react';
import FeedbackModal from './FeedbackModal';
import './DropYourStories.css';

const DropYourStories = () => {
  const [feedbackType, setFeedbackType] = useState(null);

  return (
    <section id="drop-stories" className="stories-section">
      <div className="section-header">
        <h2 className="neon-text">Drop Your Stories</h2>
        <p>Suggestions and ticket raising in one place</p>
      </div>
      
      <div className="stories-grid">
        <div className="story-card glass-card">
          <div className="story-icon">🎬</div>
          <h3>Pitch a Story</h3>
          <p>Have an epic film concept or project collaboration in mind? Tell us!</p>
          <button className="story-btn" onClick={() => setFeedbackType('idea')}>Pitch Idea</button>
        </div>

        <div className="story-card glass-card">
          <div className="story-icon">💡</div>
          <h3>Share Feedback</h3>
          <p>General thoughts, reviews, or suggestions to make Cinemates even better.</p>
          <button className="story-btn" onClick={() => setFeedbackType('suggestion')}>Give Feedback</button>
        </div>
        
        <div className="story-card glass-card">
          <div className="story-icon">🎟️</div>
          <h3>Report a Scene Error</h3>
          <p>Facing a glitch in the matrix or need account support? Let us know here.</p>
          <button className="story-btn" onClick={() => setFeedbackType('ticket')}>Report Error</button>
        </div>
      </div>

      {feedbackType && (
        <FeedbackModal 
          type={feedbackType} 
          onClose={() => setFeedbackType(null)} 
        />
      )}
    </section>
  );
};

export default DropYourStories;
