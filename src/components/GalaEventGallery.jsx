import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './GalaEventGallery.css';

const GalaEventGallery = ({ events }) => {
  const [focusedId, setFocusedId] = useState(null);
  const [displayEvents, setDisplayEvents] = useState([]);

  useEffect(() => {
    if (focusedId === null) {
      setDisplayEvents(events);
    } else {
      // Logic for 2 left, 1 center, 2 right
      const focusedIndex = events.findIndex(e => e.id === focusedId);
      const newOrder = [];
      
      // Get 2 items before (circular)
      newOrder.push(events[(focusedIndex - 2 + events.length) % events.length]);
      newOrder.push(events[(focusedIndex - 1 + events.length) % events.length]);
      
      // The focused item
      newOrder.push(events[focusedIndex]);
      
      // Get 2 items after (circular)
      newOrder.push(events[(focusedIndex + 1) % events.length]);
      newOrder.push(events[(focusedIndex + 2) % events.length]);
      
      setDisplayEvents(newOrder);
    }
  }, [focusedId, events]);

  const focusedEvent = events.find(e => e.id === focusedId);

  return (
    <div className="gala-gallery-section">
      <AnimatePresence>
        {focusedId && (
          <motion.div 
            className="gallery-dim-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFocusedId(null)}
          />
        )}
      </AnimatePresence>

      <div className="gala-gallery-container">
        <motion.div 
          layout
          className={focusedId ? "gala-cinematic-view" : "past-events-grid-view"}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
        {displayEvents.map((event, index) => {
          const isFocused = event.id === focusedId;
          const isSide = focusedId !== null && !isFocused;

          const cardVariants = {
            default: {
              scale: 1,
              filter: 'blur(0px) grayscale(0)',
              opacity: 1,
              zIndex: 1
            },
            focused: {
              scale: 1.1,
              filter: 'blur(0px) grayscale(0)',
              opacity: 1,
              zIndex: 50,
              transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }
            },
            side: {
              scale: 0.9,
              filter: 'blur(2.5px) grayscale(0.5)',
              opacity: 0.35,
              zIndex: 10,
              transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }
            }
          };

          return (
            <motion.div
              layout
              key={event.id}
              variants={cardVariants}
              initial="default"
              animate={focusedId === null ? "default" : (isFocused ? "focused" : "side")}
              whileHover={focusedId === null ? { scale: 1.02, y: -10 } : { opacity: 0.8, filter: 'blur(0px) grayscale(0)' }}
              whileTap={{ scale: 0.98 }}
              className={`gala-card ${isFocused ? 'focused' : ''} ${isSide ? 'side' : ''}`}
              onClick={() => setFocusedId(event.id)}
              transition={{ 
                layout: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }
              }}
            >
              <motion.img 
                layout
                src={event.image} 
                alt={event.name} 
                className="gala-card-img" 
              />
              <AnimatePresence>
                {!focusedId && (
                  <motion.div 
                    className="gala-card-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="gala-card-title">{event.name}</h3>
                    <p className="gala-card-desc">{event.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        </motion.div>
      </div>

      <AnimatePresence>
        {focusedId && focusedEvent && (
          <motion.div 
            className="gala-content-reveal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2 className="reveal-title">{focusedEvent.name}</h2>
            
            <motion.ul className="reveal-highlights">
              {focusedEvent.highlights && focusedEvent.highlights.map((item, idx) => (
                <motion.li 
                  key={idx}
                  className="highlight-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <p className="reveal-description">{focusedEvent.description}</p>

            <button className="back-btn" onClick={() => setFocusedId(null)}>
              Back to Gallery
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalaEventGallery;
