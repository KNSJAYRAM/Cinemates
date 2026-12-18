import { useState, useEffect, useRef } from 'react'
import EventSidebar from '../components/EventSidebar'
import PosterCard from '../components/PosterCard'
import EventCard from '../components/EventCard'
import EventModal from '../components/EventModal'
import MailSection from '../components/MailSection'
import AboutSection from '../components/AboutSection'
import './HomePage.css'

const SAMPLE_POSTERS = [
  { id: 1, title: 'Dune: Part Two', year: 2024, poster: 'https://image.tmdb.org/t/p/w300/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg' },
  { id: 2, title: 'Oppenheimer', year: 2023, poster: 'https://image.tmdb.org/t/p/w300/8Gxv8gSFCU0XLDykFvLTj4xTf0o.jpg' },
  { id: 3, title: 'The Batman', year: 2022, poster: 'https://image.tmdb.org/t/p/w300/74xTEgt7R36FVoHo1KZbWfX8iFq.jpg' },
  { id: 4, title: 'Barbie', year: 2023, poster: 'https://image.tmdb.org/t/p/w300/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg' },
]

const HERO_IMAGES = [
  '/1.jpeg', '/3.JPG', '/4.JPG', '/5.jpeg', 
  '/6.jpeg', '/7.jpeg', '/8.jpeg', '/9.jpeg', '/10.jpeg', 
  '/11.jpeg', '/12.jpeg', '/13.jpeg', '/14.jpeg', '/15.jpeg', 
  '/16.jpeg', '/17.jpeg'
].sort(() => Math.random() - 0.5);

function HomePage() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const savedEvents = localStorage.getItem('clubEvents');
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      const defaultEvents = [
        { id: 1, name: 'Main Screening', date: 'April 7, 2026', venue: 'Grand Cinema', type: 'screening' },
        { id: 2, name: 'Actor Meet & Greet', date: 'April 8, 2026', venue: 'Convention Hall', type: 'event' },
        { id: 3, name: 'Cinemates Awards', date: 'April 9, 2026', venue: 'Royal Opera', type: 'festival' },
      ];
      setEvents(defaultEvents);
      localStorage.setItem('clubEvents', JSON.stringify(defaultEvents));
    }
  }, []);

  return (
    <div className="home-page">


      <div className="home-content">

        <div className="hero-wrapper">
          <section className="hero-section glass-card">
            
            <div className="hero-glow-accent top-left"></div>
            <div className="hero-glow-accent bottom-right"></div>

            {HERO_IMAGES.map((img, index) => (
              <div key={img} className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}>
                <img
                  src={img}
                  alt={`Hero background ${index + 1}`}
                  className="hero-image"
                />
                <div className="hero-vignette"></div>
              </div>
            ))}

            <div className="hero-ui-bottom">
               <div className="hero-indicators">
                 {HERO_IMAGES.map((_, index) => (
                   <div 
                     key={index} 
                     className={`hero-dot ${index === currentImageIndex ? 'active' : ''}`}
                     onClick={() => setCurrentImageIndex(index)}
                   ></div>
                 ))}
               </div>
            </div>

          </section>
        </div>

        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}

        <AboutSection />



        <MailSection />
      </div>

      <div className="page-walker">
        <img src="https://media.tenor.com/IfHsyXV4orcAAAAj/studio-ghibli.gif" alt="Walking Ghibli Character" />
      </div>
    </div>
  )
}

export default HomePage
