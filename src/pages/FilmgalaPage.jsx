import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { initialClubEvents } from './EventsPage';
import FilmGalaEventModal from '../components/FilmGalaEventModal';
import FilmGalaAuthModal from '../components/FilmGalaAuthModal';
import FilmGalaDashboard from '../components/FilmGalaDashboard';
import { useAuth } from '../context/AuthContext';
import './FilmgalaPage.css';

const wingsData = [
  { name: 'Stage Wing (Event)', members: [{ name: 'Sahasra', role: 'Executive Head' }] },
  { name: 'Hosting Wing (Event)', members: [{ name: 'Amyuktha', role: 'Co-Head' }, { name: 'Vishrutha', role: 'Head' }] },
  { name: 'Stage Wing (Production)', members: [{ name: 'Farhaan', role: 'Head' }, { name: 'Akbar', role: 'Co-Head' }] },
  { name: 'Hospitality Wing', members: [{ name: 'Sritha', role: 'Organizer' }, { name: 'Hansika', role: 'Organizer' }, { name: 'Dinesh', role: 'Organizer' }, { name: 'Kusuma', role: 'Organizer' }] },
  { name: 'Cinematic Events Wing', members: [{ name: 'Manoj', role: 'Head' }, { name: 'Singh', role: 'Co-Head' }] },
  { name: 'Registration Wing', members: [{ name: 'Yogeshwar', role: 'Head' }, { name: 'Jaanu', role: 'Co-Head' }, { name: 'Raghavendra', role: 'Co-Head' }] },
  { name: 'Logistics Wing', members: [{ name: 'Rama Krishna', role: 'Co-Head' }, { name: 'Akhil', role: 'Head' }] },
  { name: 'Stalls Wing', members: [{ name: 'Lalith Satvik', role: 'Organizer' }, { name: 'Akbar', role: 'Organizer' }] },
  { name: 'Finance Wing', members: [{ name: 'Durgesh', role: 'Lead' }, { name: 'Amyuktha', role: 'Head' }, { name: 'Farhan', role: 'Co-Head' }] },
  { name: 'Marketing Wing', members: [{ name: 'Aswitha', role: 'Head' }, { name: 'Navyatha', role: 'Co-Head' }] },
  { name: 'Editors', members: [{ name: 'Kireeti', role: 'Head' }, { name: 'Skanda', role: 'Lead' }, { name: 'Likith', role: 'Co-Head' }] },
  { name: 'Cultural Wing', members: [{ name: 'Navyatha', role: 'Head' }, { name: 'Saani', role: 'Co-Head' }] },
  { name: 'Design & Decor Wing', members: [{ name: 'T. Sai Khyathi', role: 'Head' }, { name: 'Manohar', role: 'Co-Head' }] },
  { name: 'Writers & Documentation', members: [{ name: 'Aashish', role: 'Head' }, { name: 'Amuktha', role: 'Co-Head' }] },
  { name: 'Technical Wing', members: [{ name: 'Vardhan', role: 'Head' }, { name: 'Dheeraj', role: 'Co-Head' }] },
  { name: 'Sponsors Wing', members: [{ name: 'Roselin', role: 'Co-Head' }, { name: 'Deepak', role: 'Head' }] },
  { name: 'Non-Tech Wing', members: [{ name: 'Ramkumar', role: 'Head' }, { name: 'Jathin', role: 'Organizer' }, { name: 'Dushyanth', role: 'Co-Head' }] },
  { name: 'Photography & Videography', members: [{ name: 'Muneer', role: 'Head' }, { name: 'Moksha', role: 'Co-Head' }] },
  { name: 'Website', members: [{ name: 'Kanamarlapudi Naga Sai JayRam', role: 'Head' }, { name: 'Mahesh Balaji Nagireddy', role: 'Co-Head' }, { name: 'Nalla Rithwik', role: 'Member' }] }
];

const SECTION_KEYS = ['home', 'about', 'events', 'team', 'gallery', 'faq', 'register'];

const checklistEvents = [
  { id: 'film-challenge', title: 'The Gala Film Challenge', subtitle: 'Short Film Competition' },
  { id: 'visual-chase', title: 'The Visual Chase', subtitle: 'Cinematography' },
  { id: 'script-quest', title: 'The Script Quest', subtitle: 'Script Writing' },
  { id: 'classic-cut', title: 'The Classic Cut', subtitle: 'Editing' },
  { id: 'vocal-showdown', title: 'The Vocal Showdown', subtitle: 'Singing' },
  { id: 'poetic-canvas', title: 'The Poetic Canvas', subtitle: 'Poetry' },
  { id: 'solo-spotlight', title: 'The Solo Spotlight', subtitle: 'Solo Dance' },
  { id: 'gala-dance-off', title: 'The Gala Dance Off', subtitle: 'Group Dance' },
  { id: 'character-clash', title: 'The Character Clash', subtitle: 'Acting/Cosplay' },
  { id: 'cinephile-showdown', title: 'The Cinephile Show Down', subtitle: 'Film Quiz' }
];

const faqList = [
  {
    q: 'When is Filmgala 2026 taking place?',
    a: 'Filmgala 2026 is scheduled to take place in April 2026. Stay tuned for exact dates!'
  },
  {
    q: 'How can I submit my film for competition?',
    a: 'Submissions will open soon. You can submit your film through our official online portal once it is live.'
  },
  {
    q: 'Are there any entry fees for students?',
    a: 'Yes, there is a nominal entry fee. We also offer discounts for students with valid university ID cards.'
  },
  {
    q: 'Where is the venue for the festival?',
    a: 'The festival will be held at our main campus venue with modern screening rooms and auditoriums.'
  },
  {
    q: "Can I attend workshops if I'm not a filmmaker?",
    a: 'Absolutely! Our workshops are open to anyone passionate about cinema.'
  },
  {
    q: 'Will there be special guests at the event?',
    a: 'Yes, we are planning to host directors, actors, and cinematographers from the industry.'
  }
];

function FilmgalaPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('home');
  const [activeWing, setActiveWing] = useState(0);
  const [activeFaq, setActiveFaq] = useState(-1);
  const [modalMember, setModalMember] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedChecklistEvents, setSelectedChecklistEvents] = useState([]);
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const openEventId = params.get('openEventId');
    if (openEventId) {
      const evtToOpen = initialClubEvents.find(e => e.id === openEventId);
      if (evtToOpen) {
        // Set the section to events and open the modal
        setActiveSection('events');
        setSelectedEvent(evtToOpen);
        // Remove the query parameter from URL to prevent reopening on reload
        navigate('/filmgala', { replace: true });
      }
    }
  }, [location.search, navigate]);

  const toggleEventSelection = (eventId) => {
    setSelectedChecklistEvents(prev => 
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
  };

  const [showAuthModal, setShowAuthModal]   = useState(false);
  const [showDashboard, setShowDashboard]   = useState(false);
  const [dashboardTab,  setDashboardTab]    = useState('overview');
  const [profileOpen,   setProfileOpen]     = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const [scrolled, setScrolled] = useState(false);

  const openDashboard = (tab = 'overview') => {
    setDashboardTab(tab);
    setShowDashboard(true);
    setProfileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mappedTeamData = useMemo(
    () =>
      wingsData.map((wing) => ({
        ...wing,
        members: wing.members.map((member) => {
          return {
            ...member,
            contribution: `Leading operations and ensuring successful execution of the ${wing.name} initiatives.`
          };
        })
      })),
    []
  );

  useEffect(() => {
    document.body.style.overflow = modalMember || lightboxImage ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalMember, lightboxImage]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalMember(null);
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const goToSection = (section) => {
    const target = SECTION_KEYS.includes(section) ? section : 'home';
    setActiveSection(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const isVisible = (...names) => names.includes(activeSection);

  const onNavClick = (e, section) => {
    e.preventDefault();
    goToSection(section);
  };

  return (
    <div className="filmgala-page">

      {/* FilmGala's own fixed navbar — replaces the global Cinemates header */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          {/* Logo */}
          <a href="/filmgala" className="text-logo-wrapper" onClick={(e) => { e.preventDefault(); goToSection('home'); }}>
            <span className="logo-film">FILM</span>
            <span className="logo-gala">GALA</span>
            <span className="logo-year-text">2026</span>
          </a>

          {/* Section links */}
          <div className="nav-links">
            <a href="#about"    onClick={(e) => onNavClick(e, 'about')}>About</a>
            <a href="#events"   onClick={(e) => onNavClick(e, 'events')}>Events</a>
            <a href="#team"     onClick={(e) => onNavClick(e, 'team')}>Team</a>
            <a href="#gallery"  onClick={(e) => onNavClick(e, 'gallery')}>Gallery</a>
            <a href="#faq"      onClick={(e) => onNavClick(e, 'faq')}>FAQ</a>
            <a href="/" className="fg-back-link" onClick={(e) => { e.preventDefault(); navigate('/'); }}>← Cinemates</a>
          </div>

          {/* Profile icon — right side */}
          <div className="fg-nav-profile" ref={profileRef}>
            {isAuthenticated ? (
              <>
                <button
                  className="fg-avatar-btn"
                  onClick={() => setProfileOpen((o) => !o)}
                  title={user?.name || 'Profile'}
                >
                  {user?.profile_picture
                    ? <img src={user.profile_picture} alt="avatar" className="fg-avatar-img" />
                    : <span className="fg-avatar-initials">
                        {user?.name ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?'}
                      </span>
                  }
                </button>

                {profileOpen && (
                  <div className="fg-profile-dropdown">
                    <div className="fg-dropdown-header">
                      <p className="fg-dropdown-name">{user?.name}</p>
                      <p className="fg-dropdown-email">{user?.email}</p>
                    </div>
                    <div className="fg-dropdown-divider" />
                    <button className="fg-dropdown-item" onClick={() => openDashboard('overview')}>
                      <span>👤</span> View Profile
                    </button>
                    <button className="fg-dropdown-item" onClick={() => openDashboard('registrations')}>
                      <span>🎟️</span> My Registrations
                    </button>
                    <button className="fg-dropdown-item" onClick={() => openDashboard('settings')}>
                      <span>⚙️</span> Settings
                    </button>
                    {user?.role === 'admin' && (
                      <button className="fg-dropdown-item fg-dropdown-admin" onClick={() => openDashboard('admin')}>
                        <span>🔐</span> Admin Portal
                      </button>
                    )}
                    <div className="fg-dropdown-divider" />
                    <button className="fg-dropdown-item fg-dropdown-logout" onClick={logout}>
                      <span>↩</span> Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                className="fg-login-btn"
                onClick={() => setShowAuthModal(true)}
              >
                Login / Signup
              </button>
            )}
          </div>
        </div>
      </nav>

      {isVisible('home') && (
        <>
          <header className="hero-new" id="home">
            <div className="hero-content-new container">
              <div className="hero-left">
                <div className="hero-accent">
                  <div className="record-dot"></div>
                  <div className="accent-line"></div>
                </div>
                <div className="hero-text-content">
                  <p className="hero-date-new">APRIL 2026</p>
                  <h1 className="hero-title-new">FILM GALA<br /><span className="hero-year">2026</span></h1>
                  <p className="hero-tagline-new">Where Stories Come Alive.</p>
                </div>
              </div>
              <div className="hero-right">
                <div className="cinematic-stills">
                  <img src="Poetic Canvas.png" className="still still-1" alt="Cinematic Still 1" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                  <img src="Script Quest.png" className="still still-2" alt="Cinematic Still 2" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                  <img src="Solo Spotlight.png" className="still still-3" alt="Cinematic Still 3" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                  <img src="Visual Chase.png" className="still still-4" alt="Cinematic Still 4" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                  <img src="Vocal Showdown.png" className="still still-5" alt="Cinematic Still 5" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                  <img src="Gala Film.png" className="still still-6" alt="Cinematic Still 6" loading="lazy" onClick={(e) => setLightboxImage(e.currentTarget.src)} />
                </div>
              </div>
            </div>
            <div className="hero-marquee">
              <div className="marquee-track">
                <span>DIRECTORS</span><span>•</span><span>ACTORS</span><span>•</span><span>CINEMATOGRAPHERS</span><span>•</span>
                <span>PRODUCERS</span><span>•</span><span>SCREENWRITERS</span><span>•</span><span>EDITORS</span><span>•</span><span>COMPOSERS</span><span>•</span>
                <span>DIRECTORS</span><span>•</span><span>ACTORS</span><span>•</span><span>CINEMATOGRAPHERS</span><span>•</span>
                <span>PRODUCERS</span><span>•</span><span>SCREENWRITERS</span><span>•</span><span>EDITORS</span><span>•</span><span>COMPOSERS</span><span>•</span>
              </div>
            </div>
          </header>

          <section className="home-teasers" id="home-teasers">
            <div className="teaser-card">
              <h4 className="section-subtitle">THE VISION</h4>
              <h2 className="teaser-title">Learn Our Story</h2>
              <p className="teaser-desc">A celebration of modern cinema and independent storytelling.</p>
              <a href="#about" className="btn-outline" onClick={(e) => onNavClick(e, 'about')}>MORE ABOUT US</a>
            </div>
            <div className="teaser-card">
              <h4 className="section-subtitle">THE FESTIVAL</h4>
              <h2 className="teaser-title">See What&apos;s Happening</h2>
              <p className="teaser-desc">Workshops, exclusive screenings, and elite competitions.</p>
              <a href="#events" className="btn-filled" onClick={(e) => onNavClick(e, 'events')}>EXPLORE EVENTS &rarr;</a>
            </div>
            <div className="teaser-card">
              <h4 className="section-subtitle">THE MAGIC</h4>
              <h2 className="teaser-title">Meet The Organizers</h2>
              <p className="teaser-desc">The passionate team working tirelessly behind the scenes.</p>
              <a href="#team" className="btn-outline" onClick={(e) => onNavClick(e, 'team')}>VIEW THE TEAM</a>
            </div>
          </section>
        </>
      )}

      {isVisible('about') && (
        <section className="split-teasers" id="about">
          <div className="split-half split-left">
            <div className="split-content">
              <h4 className="section-subtitle split-subtitle">THE VISION</h4>
              <h2 className="split-title">A Celebration of Modern Cinema</h2>
              <p className="split-desc split-desc-limit">Filmgala, organized by Cinemates at SRM University-AP, is a vibrant celebration of cinema, creativity, and artistic expression. It brings together filmmakers, performers, and enthusiasts to showcase their talent across various film and cultural events.

With a mix of competitions, screenings, and engaging activities, Filmgala provides a dynamic platform for participants to explore storytelling, performance, and visual creativity. The event encourages innovation, collaboration, and a passion for cinema, creating an inspiring environment for emerging talent.

Filmgala is not just an event—it is a celebration of creativity where stories, performances, and ideas come to life.</p>
            </div>
            <div className="split-bg split-bg-left"></div>
          </div>
          <div className="split-half split-right">
            <div className="split-content">
              <h4 className="section-subtitle split-subtitle">THE FESTIVAL</h4>
              <h2 className="split-title">By The Numbers</h2>
              <div className="split-stats">
                <div>
                  <h3 className="split-stat">15+</h3>
                  <p className="split-stat-label">EVENTS</p>
                </div>
                <div>
                  <h3 className="split-stat">800+</h3>
                  <p className="split-stat-label">ATTENDEES</p>
                </div>
                <div>
                  <h3 className="split-stat">12</h3>
                  <p className="split-stat-label">JUDGES</p>
                </div>
              </div>
            </div>
            <div className="split-bg split-bg-right"></div>
          </div>
        </section>
      )}

      {isVisible('events') && (() => {
        // Map category emoji prefix → FilmGala badge style
        const BADGE_MAP = {
          '🎬': { label: 'FILM',        cls: 'badge-screening'   },
          '💃': { label: 'DANCE',       cls: 'badge-workshop'    },
          '🎤': { label: 'PERFORMANCE', cls: 'badge-competition'  },
          '✍️': { label: 'CREATIVE',    cls: 'badge-workshop'    },
          '🎭': { label: 'FUN',         cls: 'badge-competition'  },
        };
        const getBadge = (category = '') => {
          const emoji = [...category][0];
          return BADGE_MAP[emoji] || { label: 'EVENT', cls: 'badge-screening' };
        };

        // Group events by category
        const grouped = {};
        initialClubEvents.forEach(evt => {
          const cat = evt.category || 'Other';
          if (!grouped[cat]) grouped[cat] = [];
          grouped[cat].push(evt);
        });

        return (
          <section className="events-new" id="events">
            <div className="container">
              <h2 className="section-title-large events-center">Film Gala Events</h2>
              <p className="events-description">Every discipline of cinematic art — under one roof. Choose your arena.</p>

              {Object.entries(grouped).map(([categoryName, eventsArr]) => {
                const badge = getBadge(categoryName);
                return (
                  <div key={categoryName} className="fg-event-category">
                    <h3 className="fg-category-heading">{categoryName}</h3>
                    <div className="events-grid">
                      {eventsArr.map((evt) => (
                        <div className="event-card" key={evt.id}>
                          <div className="event-img-wrap">
                            <img src={evt.image} className="event-img" alt={evt.name} loading="lazy" />
                            <span className={`evt-badge ${badge.cls}`}>{badge.label}</span>
                          </div>
                          <div className="event-info">
                            <div className="evt-meta">{evt.date} · {evt.venue}</div>
                            <h3 className="evt-title">{evt.name}</h3>
                            <p className="evt-desc">{evt.description}</p>
                            <button
                              type="button"
                              className="evt-link evt-link-btn"
                              onClick={() => setSelectedEvent(evt)}
                            >LEARN MORE →</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {isVisible('team') && (
        <section className="core-team-new" id="team">
          <div className="container">
            <h2 className="section-title-large text-center">The Team</h2>
            <p className="team-intro">Meet the creative minds and technical wizards dedicated to local cinematic excellence.</p>
            <div className="team-interactive-container">
              <div className="team-sidebar">
                {mappedTeamData.map((wing, index) => (
                  <button
                    key={wing.name}
                    className={`wing-tab ${activeWing === index ? 'active' : ''}`}
                    onClick={() => setActiveWing(index)}
                  >
                    {wing.name}
                  </button>
                ))}
              </div>
              <div className="team-content">
                <div className="wing-section" id={`wing-${activeWing}`}>
                  <h3 className="wing-title">{mappedTeamData[activeWing].name}</h3>
                  <div className="wing-members-grid">
                    {mappedTeamData[activeWing].members.map((member) => (
                      <div
                        className="member-photo-card"
                        key={`${mappedTeamData[activeWing].name}-${member.name}`}
                        onClick={() => setModalMember(member)}
                      >
                        <div className="member-img-wrap">
                          <div className="fg-avatar">
                            {member.name ? member.name.charAt(0).toUpperCase() : '?'}
                          </div>
                        </div>
                        <div className="member-info">
                          <h4 className="m-name">{member.name}</h4>
                          <p className="m-role">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {isVisible('gallery') && (
        <section className="gallery-new" id="gallery">
          <div className="container">
            <h2 className="section-title-large text-center">Gallery</h2>
            <p className="gallery-intro">Moments captured from previous galas and behind-the-scenes shoots.</p>
            <div className="masonry-grid">
              <div className="masonry-card large"><img src="/FG-1.JPG" className="masonry-img" alt="Gallery 1" loading="lazy" /></div>
              <div className="masonry-card"><img src="/FG-2.JPG" className="masonry-img" alt="Gallery 2" loading="lazy" /></div>
              <div className="masonry-card"><img src="/FG-3.JPG" className="masonry-img" alt="Gallery 2" loading="lazy" /></div>
              <div className="masonry-card wide"><img src="/FG-5.jpeg" className="masonry-img" alt="Gallery 3" loading="lazy" /></div>
              <div className="masonry-card"><img src="/FG-6.jpeg" className="masonry-img" alt="Gallery 4" loading="lazy" /></div>
              <div className="masonry-card"><img src="/FG-8.jpeg" className="masonry-img" alt="Gallery 4" loading="lazy" /></div>
              <div className="masonry-card large"><img src="/FG-4.jpeg" className="masonry-img" alt="Gallery 5" loading="lazy" /></div>
              <div className="masonry-card"><img src="/FG-7.jpeg" className="masonry-img" alt="Gallery 2" loading="lazy" /></div>
            </div>
          </div>
        </section>
      )}



      {isVisible('faq') && (
        <section className="faq-new" id="faq">
          <div className="container faq-container">
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <div className="faq-accordion">
              {faqList.map((item, index) => (
                <div className={`faq-item ${activeFaq === index ? 'active' : ''}`} key={item.q}>
                  <button className="faq-question" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}>
                    {item.q}
                    <span className="faq-icon">+</span>
                  </button>
                  <div className="faq-answer" style={{ maxHeight: activeFaq === index ? '220px' : 0 }}>
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isVisible('register') && (
        <section className="register-section" id="register">
          <div className="register-container-unique">
            <div className="register-decor">
              <span className="decor-text">SECURE YOUR SPOT</span>
              <div className="decor-line"></div>
            </div>
            <div className="register-glass-panel">
              <div className="glass-left">
                <h2 className="glass-title">JOIN<br />THE<br />GALA</h2>
                <p className="glass-date">APR 2026</p>
              </div>
              <div className="glass-right">
                <div className="glass-form-wrap">
                  <h3 className="form-title-new">Create Account</h3>
                  <p className="form-subtitle-new">Your access pass to cinematic excellence.</p>
                  <form className="register-form-new">
                    <div className="input-group-new"><input type="text" id="reg-name-new" placeholder=" " required /><label htmlFor="reg-name-new">Full Name</label></div>
                    <div className="input-group-new"><input type="email" id="reg-email-new" placeholder=" " required /><label htmlFor="reg-email-new">Email Address</label></div>
                    <div className="input-group-new"><input type="password" id="reg-password-new" placeholder=" " required /><label htmlFor="reg-password-new">Password</label></div>
                    
                    <div className="events-checklist-container">
                      <h4 className="checklist-title">Select Events</h4>
                      <div className="checklist-grid">
                        {checklistEvents.map(evt => {
                          const isSelected = selectedChecklistEvents.includes(evt.id);
                          return (
                            <label key={evt.id} className={`checklist-item ${isSelected ? 'selected' : ''}`}>
                              <input 
                                type="checkbox" 
                                className="checklist-checkbox"
                                checked={isSelected}
                                onChange={() => toggleEventSelection(evt.id)}
                              />
                              <div className="checklist-item-content">
                                <span className="checklist-item-title">{evt.title}</span>
                                <span className="checklist-item-subtitle">{evt.subtitle}</span>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="form-actions-new">
                      <button type="submit" className="btn-submit-new">REGISTER <span className="arrow">&rarr;</span></button>
                      <button type="button" className="btn-google-icon" title="Continue with Google" aria-label="Continue with Google">
                        <svg className="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.9c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.13-10.36 7.13-17.65z" />
                          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                          <path fill="none" d="M0 0h48v48H0z" />
                        </svg>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div id="member-modal" className={`modal ${modalMember ? 'show' : ''}`} onClick={(e) => e.target === e.currentTarget && setModalMember(null)}>
        <div className="modal-content">
          <span className="modal-close" onClick={() => setModalMember(null)}>&times;</span>
          <div className="modal-body">
            <div className="fg-avatar modal-avatar">
              {modalMember?.name ? modalMember.name.charAt(0).toUpperCase() : '?'}
            </div>
            <div className="modal-text">
              <h3 id="modal-name">{modalMember?.name || 'Name'}</h3>
              <p id="modal-role">{modalMember?.role || 'Role'}</p>
              <div className="modal-divider"></div>
              <p id="modal-contribution">{modalMember?.contribution || 'Contribution text goes here.'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`lightbox-modal ${lightboxImage ? 'show' : ''}`} onClick={(e) => e.target === e.currentTarget && setLightboxImage(null)}>
        <span className="lightbox-close" onClick={() => setLightboxImage(null)}>&times;</span>
        <img className="lightbox-content" src={lightboxImage || ''} alt="Lightbox Image" />
      </div>
      {selectedEvent && (
        <FilmGalaEventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}

      {showAuthModal && (
        <FilmGalaAuthModal onClose={() => setShowAuthModal(false)} />
      )}

      {showDashboard && (
        <FilmGalaDashboard
          initialTab={dashboardTab}
          onClose={() => setShowDashboard(false)}
        />
      )}
    </div>
  );
}

export default FilmgalaPage;