import { useState, useEffect } from 'react';
import EventModal from '../components/EventModal';
import { eventService } from '../services/mockBackend';
import { motion, AnimatePresence } from 'framer-motion';
import './EventsPage.css';

export const initialClubEvents = [
  {
    id: "f1",
    category: "🎬 Film & Editing Events",
    name: "The Gala Film Challenge",
    subtitle: "Short Film Competition",
    description: "Showcase your storytelling prowess. Compete against the best student directors in this premier short film showdown.",
    image: "Gala Film.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "f4",
    category: "🎬 Film & Editing Events",
    name: "The Visual Chase",
    subtitle: "Cinematography Challenge",
    description: "Let the camera do the talking. A visual contest focusing entirely on lighting, composition, and camera movement.",
    image: "Visual Chase.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "f5",
    category: "🎬 Film & Editing Events",
    name: "The Classic Cut",
    subtitle: "Trailer Editing Competition",
    description: "Take raw footage and cut a trailer that leaves the audience breathless. Timing, rhythm, and impact are key.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "d2",
    category: "💃 Dance Events",
    name: "The Solo Spotlight",
    subtitle: "Solo Dance",
    description: "The stage is yours. Deliver a captivating solo performance that showcases your unique style and raw talent.",
    image: "Solo Spotlight.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "d3",
    category: "💃 Dance Events",
    name: "The Gala Dance Off",
    subtitle: "Group Dance",
    description: "Perfect harmony between groups of dancers. Share the spotlight and tell a story through synchronized movement.",
    image: "Dance Off.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "p1",
    category: "🎤 Performance Events",
    name: "The Vocal Showdown",
    subtitle: "Singing Competition",
    description: "Let your voice echo through the arena. A vocal battle seeking the most powerful and emotive singers.",
    image: "Vocal Showdown.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  
  {
    id: "p3",
    category: "✍️ Creative & Literary Events",
    name: "The Poetic Canvas",
    subtitle: "Poetry / Spoken Word",
    description: "Words hold immense power. Share your original poetry and spoken word art in an intimate, expressive setting.",
    image: "Poetic Canvas.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "c1",
    category: "✍️ Creative & Literary Events",
    name: "The Script Quest",
    subtitle: "Script Writing Competition",
    description: "Every great film starts on paper. Pitch and write original screenplays that captivate and inspire.",
    image: "Script Quest.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "e1",
    category: "🎭 Fun & Engagement Events",
    name: "The Character Clash",
    subtitle: "Acting/Cosplay",
    description: "Bring iconic characters to life. Dress up and roleplay as your favorite cinematic heroes or villains.",
    image: "https://images.unsplash.com/photo-1612487528505-d2338264c821?auto=format&fit=crop&q=80&w=800",
    date: "To Be Announced",
    venue: "SRM University AP"
  },
  {
    id: "e2",
    category: "🎭 Fun & Engagement Events",
    name: "The Cinephile Show Down",
    subtitle: "Movie Quiz",
    description: "Test your cinematic knowledge. A fast-paced trivia challenge for the ultimate film buffs and movie geeks.",
    image: "Classic Cut.png",
    date: "To Be Announced",
    venue: "SRM University AP"
  }
];

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-timer">
      <div className="time-box">
        <span className="time-value neon-text">{timeLeft.days}</span>
        <span className="time-label">Days</span>
      </div>
      <div className="time-box">
        <span className="time-value neon-text">{timeLeft.hours}</span>
        <span className="time-label">Hours</span>
      </div>
      <div className="time-box">
        <span className="time-value neon-text">{timeLeft.minutes}</span>
        <span className="time-label">Mins</span>
      </div>
      <div className="time-box">
        <span className="time-value neon-text">{timeLeft.seconds}</span>
        <span className="time-label">Secs</span>
      </div>
    </div>
  );
};

const DEFAULT_CATEGORY_IMAGES = {
  "🎬 Film & Editing Events": [
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1601156260152-4fd325493b8e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=800"
  ],
  "💃 Dance Events": [
    "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&q=80&w=800"
  ],
  "🎤 Performance Events": [
    "https://images.unsplash.com/photo-1516280440502-0eeb3d52cb34?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&q=80&w=800"
  ],
  "✍️ Creative & Literary Events": [
    "https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&q=80&w=800"
  ],
  "🎭 Fun & Engagement Events": [
    "https://images.unsplash.com/photo-1612487528505-d2338264c821?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1574226516314-8fcd215cfde1?auto=format&fit=crop&q=80&w=800"
  ],
  "⭐ Club Announcements & Additions": [
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=800"
  ]
};

const getEventImage = (event, index) => {
  if (event.image && event.image.trim() !== '') return event.image;
  const categoryImages = DEFAULT_CATEGORY_IMAGES[event.category || event.type] || DEFAULT_CATEGORY_IMAGES["⭐ Club Announcements & Additions"];
  return categoryImages[index % categoryImages.length];
};

function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [categorizedEvents, setCategorizedEvents] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const festivalStartDate = 'April 29, 2026 09:00:00';

  useEffect(() => {
    const fetchAndSyncEvents = async () => {
      try {
        let eventsList = await eventService.getAllEvents();
        
        // Filter events to only keep those that match the FilmGala initial events list
        const allowedEventNames = initialClubEvents.map(e => e.name);
        let filteredEvents = eventsList.filter(evt => allowedEventNames.includes(evt.name || evt.title));
        
        // If the filtered FilmGala events are not in Firestore yet, seed them
        if (filteredEvents.length === 0) {
          for (const ev of initialClubEvents) {
            const { id, ...eventData } = ev; // Omit hardcoded id so Firestore generates one
            await eventService.createEvent(eventData);
          }
          eventsList = await eventService.getAllEvents();
          filteredEvents = eventsList.filter(evt => allowedEventNames.includes(evt.name || evt.title));
        }

        const grouped = {};
        filteredEvents.forEach(evt => {
          const safeCategory = evt.category || evt.type || "⭐ Club Announcements & Additions";
          const finalCategory = (safeCategory === 'event' || safeCategory === 'screening' || safeCategory === 'festival') 
                                  ? "⭐ Club Announcements & Additions" : safeCategory;

          if (!grouped[finalCategory]) {
            grouped[finalCategory] = [];
          }
          grouped[finalCategory].push(evt);
        });

        setCategorizedEvents(grouped);
      } catch (error) {
        console.error("Failed to sync events:", error);
      }
    };
    
    fetchAndSyncEvents();
  }, []);

  return (
    <div className="events-page intro-fade">
      <div className="events-header">
        <h1 className="neon-text">CINEMATES EVENTS</h1>
        <p className="events-subtitle">The spectacle begins in...</p>
        <CountdownTimer targetDate={festivalStartDate} />
      </div>

      <div className="events-controls" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', minWidth: '280px' }}>
          <i className="fa-solid fa-search" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }}></i>
          <input 
            type="text" 
            placeholder="Search events..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '12px 15px 12px 40px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '30px', outline: 'none' }}
          />
        </div>
        <select 
          value={filterCategory} 
          onChange={(e) => setFilterCategory(e.target.value)}
          style={{ padding: '12px 20px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '30px', outline: 'none', cursor: 'pointer' }}
        >
          <option value="All">All Categories</option>
          {Object.keys(categorizedEvents).map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="events-categories-container">
        {Object.entries(categorizedEvents).map(([categoryName, eventsArray], index) => {
          if (filterCategory !== 'All' && categoryName !== filterCategory) return null;
          
          const filteredEvents = eventsArray.filter(evt => 
            (evt.name || evt.title || '').toLowerCase().includes(searchTerm.toLowerCase())
          );
          
          if (filteredEvents.length === 0) return null;

          return (
            <div key={index} className="event-category-section">
              <h2 className="category-title">{categoryName}</h2>
              <div className="cinematic-grid">
                {filteredEvents.map((event) => (
                  <div 
                    key={event.id} 
                    className="cinematic-card glass-card"
                    onClick={() => setSelectedEvent({
                      ...event,
                      title: event.name || event.title,
                      type: event.subtitle || event.type,
                      date: event.date || "To Be Announced",
                      venue: event.venue || "Main Campus"
                    })}
                  >
                    <img src={getEventImage(event, index)} alt={event.name || event.title} className="cinematic-image" loading="lazy" />
                    <div className="cinematic-overlay">
                      <span className="fg-tag">From FilmGala</span>
                      <h3 className="cinematic-title">{event.name || event.title}</h3>
                      <p className="cinematic-subtitle">{event.subtitle || event.type}</p>
                      <p className="cinematic-desc">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selectedEvent && (
        <EventModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
      

    </div>
    
  );
}

export default EventsPage;