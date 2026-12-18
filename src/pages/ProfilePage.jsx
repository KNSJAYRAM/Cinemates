import React, { useState, useEffect } from 'react';
import { initialClubEvents } from '../eventsData';
import { useAuth } from '../context/AuthContext';
import { authService, eventService, registrationService } from '../services/mockBackend';
import toast from 'react-hot-toast';
import AdminUsersPanel from '../components/AdminUsersPanel';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, updateSessionUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Local profile state
  const [userProfile, setUserProfile] = useState({ name: '', email: '', bio: '' });
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [registeredEvents, setRegisteredEvents] = useState([]);
  
  // Admin State
  const isAdmin = user?.role === 'admin';
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ 
    name: '', date: '', venue: '', category: '⭐ Club Announcements & Additions', subtitle: '', image: '', description: '', registrationDetails: '' 
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (user) {
      setUserProfile({ name: user.name || '', email: user.email || '', bio: user.bio || '' });
      fetchRegistrations();
    }
    if (isAdmin) {
      fetchAdminEvents();
    }
  }, [user, isAdmin]);

  const fetchRegistrations = async () => {
    if (!user) return;
    try {
      // Get array of registration docs { eventId, userId }
      const regDocs = await registrationService.getUserRegistrations(user.id);
      
      // Get full events list to map data
      const allEvents = await eventService.getAllEvents();
      
      const hydratedEvents = regDocs.map(reg => {
        const evData = allEvents.find(e => e.id === reg.eventId);
        return evData ? { ...evData, registrationId: reg.id } : null;
      }).filter(Boolean);
      
      setRegisteredEvents(hydratedEvents);
    } catch(e) { console.error(e); }
  };

  const fetchAdminEvents = async () => {
    try {
      const data = await eventService.getAllEvents();
      setEvents(data);
    } catch(e) { console.error(e); }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const updatedUser = await authService.updateProfile(user.id, { name: userProfile.name, bio: userProfile.bio });
      updateSessionUser({ ...user, ...updatedUser });
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile: ' + error.message);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      return toast.error("New passwords do not match.");
    }
    try {
      await authService.changePassword(user.id, passwords.oldPassword, passwords.newPassword);
      toast.success('Password changed successfully!');
      setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeregister = async (registrationId) => {
    if (window.confirm("Are you sure you want to cancel your ticket?")) {
      try {
        await registrationService.cancelRegistration(registrationId);
        toast.success("Ticket cancellation successful.");
        fetchRegistrations();
      } catch (e) {
        toast.error("Failed to cancel: " + e.message);
      }
    }
  };

  // ADMIN FUNCTIONS 
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2MB.");
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewEvent({ ...newEvent, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddOrUpdateEvent = async (e) => {
    e.preventDefault();
    if (!newEvent.name || !newEvent.date) return;
    
    const toastId = toast.loading("Processing event...");
    try {
      if (editingId) {
        await eventService.updateEvent(editingId, newEvent);
      } else {
        await eventService.createEvent(newEvent);
      }
      toast.success("Event saved successfully", { id: toastId });
      setEditingId(null);
      setNewEvent({ name: '', date: '', venue: '', category: '⭐ Club Announcements & Additions', subtitle: '', image: '', description: '', registrationDetails: '' });
      fetchAdminEvents();
    } catch (error) {
      toast.error(error.message, { id: toastId });
    }
  };

  const handleEditEvent = (event) => {
    setEditingId(event.id);
    setNewEvent(event);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveEvent = async (id) => {
    if (window.confirm("Are you sure you want to completely remove this event?")) {
      try {
        await eventService.deleteEvent(id);
        toast.success("Event deleted.");
        fetchAdminEvents();
      } catch(e) {
        toast.error(e.message);
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setNewEvent({ name: '', date: '', venue: '', category: '⭐ Club Announcements & Additions', subtitle: '', image: '', description: '', registrationDetails: '' });
  };

  return (
    <div className="profile-page intro-fade">
      <div className="profile-container">
        
        {/* SIDEBAR */}
        <div className="profile-sidebar glass-card">
          <div className="profile-summary">
            <div className="profile-avatar">
              <i className="fa-solid fa-user"></i>
            </div>
            <h3 className="profile-name">{userProfile.name}</h3>
            <p className="profile-email">{userProfile.email}</p>
            {isAdmin && <span className="admin-badge">Admin</span>}
          </div>

          <div className="profile-nav">
            <button className={`profile-nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
              <i className="fa-solid fa-chart-pie"></i> Overview
            </button>
            <button className={`profile-nav-btn ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
              <i className="fa-solid fa-calendar-check"></i> My Events
            </button>
            <button className={`profile-nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
              <i className="fa-solid fa-gear"></i> Settings
            </button>
            
            {isAdmin && (
              <button className={`profile-nav-btn admin-mode ${activeTab === 'admin' ? 'active' : ''}`} onClick={() => setActiveTab('admin')}>
                <i className="fa-solid fa-lock"></i> Admin Panel
              </button>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <div className="profile-content">
          
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="dashboard-content-section glass-card">
              <h2 className="profile-section-title neon-text" style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: 0 }}>
                <i className="fa-solid fa-chart-pie"></i> Dashboard Overview
              </h2>
              
              <div className="stats-grid">
                <div className="stat-card" style={{ background: 'linear-gradient(135deg, rgba(255,45,45,0.1), transparent)' }}>
                  <i className="fa-solid fa-ticket-alt" style={{ fontSize: '2.5rem', color: 'var(--accent-red)', marginBottom: '15px' }}></i>
                  <div className="stat-value" style={{ margin: '10px 0' }}>{registeredEvents.length}</div>
                  <div className="stat-label">Registered Events</div>
                </div>
                <div className="stat-card" style={{ background: 'linear-gradient(135deg, rgba(18,75,153,0.1), transparent)' }}>
                  <i className="fa-solid fa-film" style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', marginBottom: '15px' }}></i>
                  <div className="stat-value" style={{ margin: '10px 0' }}>0</div>
                  <div className="stat-label">Films Added</div>
                </div>
                <div className="stat-card" style={{ background: 'linear-gradient(135deg, rgba(46,213,115,0.1), transparent)' }}>
                  <i className="fa-solid fa-star" style={{ fontSize: '2.5rem', color: '#2ed573', marginBottom: '15px' }}></i>
                  <div className="stat-value" style={{ margin: '10px 0', fontSize: '2rem' }}>Active</div>
                  <div className="stat-label">Membership Status</div>
                </div>
              </div>

              <div className="about-me" style={{ background: 'rgba(0,0,0,0.3)', padding: '30px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: '#eee' }}>
                  <i className="fa-solid fa-quote-left" style={{ color: 'var(--accent-red)' }}></i> About Me
                </h3>
                <p style={{ color: '#ccc', lineHeight: '1.8', fontSize: '1.05rem', fontStyle: 'italic', margin: 0 }}>"{userProfile.bio}"</p>
              </div>
            </div>
          )}

          {/* TAB: MY EVENTS */}
          {activeTab === 'events' && (
            <div className="dashboard-content-section glass-card">
              <h2 className="profile-section-title neon-text">My Registered Events</h2>
              {registeredEvents.length === 0 ? (
                <div className="empty-events">
                  <i className="fa-regular fa-calendar-xmark" style={{ fontSize: '3rem', marginBottom: '15px' }}></i>
                  <p>You haven't registered for any events yet.</p>
                </div>
              ) : (
                <div className="registered-events-list">
                  {registeredEvents.map(event => (
                    <div key={event.id} className="registered-event-card">
                      <div className="registered-event-info">
                        <div className="event-icon" style={{ fontSize: '2rem' }}>🎟️</div>
                        <div className="registered-event-details">
                          <h3>{event.name}</h3>
                          <p>{event.date} • {event.venue}</p>
                        </div>
                      </div>
                      <button onClick={() => handleDeregister(event.id)} className="deregister-btn">
                        Cancel Registration
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="dashboard-content-section glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
              
              <div>
                <h2 className="profile-section-title neon-text" style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: 'none' }}>Edit Profile</h2>
                <form onSubmit={handleProfileUpdate} className="settings-form" style={{ background: 'rgba(0,0,0,0.2)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="settings-form-group">
                    <label>Display Name</label>
                    <input type="text" value={userProfile.name} onChange={(e) => setUserProfile({...userProfile, name: e.target.value})} required/>
                  </div>
                  <div className="settings-form-group">
                    <label>Email Address <span style={{fontSize:'0.8rem', color:'#aaa'}}>(Cannot be changed)</span></label>
                    <input type="email" value={userProfile.email} disabled style={{ opacity: 0.5, cursor: 'not-allowed' }} />
                  </div>
                  <div className="settings-form-group" style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '8px' }}>Bio</label>
                    <textarea rows="4" value={userProfile.bio} onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})} placeholder="Tell the community about yourself..." style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none', resize: 'vertical' }}></textarea>
                  </div>
                  <button type="submit" className="update-btn" style={{ width: '100%', marginTop: '10px' }}>Save Profile Changes</button>
                </form>
              </div>

              <div>
                <h2 className="profile-section-title neon-text" style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--accent-red)', borderBottom: 'none' }}>Change Password</h2>
                <form onSubmit={handlePasswordChange} className="settings-form" style={{ background: 'rgba(0,0,0,0.2)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="settings-form-group">
                    <label>Current Password</label>
                    <input type="password" value={passwords.oldPassword} onChange={(e) => setPasswords({...passwords, oldPassword: e.target.value})} required/>
                  </div>
                  <div className="settings-form-group">
                    <label>New Password</label>
                    <input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})} required minLength={8}/>
                  </div>
                  <div className="settings-form-group">
                    <label>Confirm New Password</label>
                    <input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})} required minLength={8}/>
                  </div>
                  <button type="submit" className="update-btn" style={{ width: '100%', background: 'linear-gradient(135deg, #ff4757, #ff6b81)', marginTop: '10px' }}>Update Password</button>
                </form>
              </div>

            </div>
          )}

          {/* TAB: ADMIN */}
          {isAdmin && activeTab === 'admin' && (
            <div className="dashboard-content-section glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              <h2 className="profile-section-title neon-text" style={{ color: 'var(--accent-blue)', margin: 0, paddingBottom: '15px' }}>Admin Control Panel</h2>
              
              <div className="admin-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' }}>
                
                {/* Form Column */}
                <div className="admin-form-col" style={{ background: 'rgba(0,0,0,0.2)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
                    <i className="fa-solid fa-plus-circle" style={{ marginRight: '10px', color: 'var(--accent-blue)' }}></i>
                    {editingId ? "Edit Event" : "Add New Event"}
                  </h3>
                  <form onSubmit={handleAddOrUpdateEvent} className="event-form" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      <input type="text" value={newEvent.name} onChange={e => setNewEvent({...newEvent, name: e.target.value})} placeholder="Event Name" required style={{ width: '100%', padding: '14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none', transition: 'border-color 0.3s' }}/>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <input type="text" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} placeholder="Date" required style={{ width: '100%', padding: '14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none' }}/>
                        <input type="text" value={newEvent.venue} onChange={e => setNewEvent({...newEvent, venue: e.target.value})} placeholder="Venue" style={{ width: '100%', padding: '14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none' }}/>
                      </div>
                      
                      <select value={newEvent.category || '⭐ Club Announcements & Additions'} onChange={e => setNewEvent({...newEvent, category: e.target.value})} style={{ width: '100%', padding: '14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none' }}>
                        <option value="⭐ Club Announcements & Additions">Announcements & Additions</option>
                        <option value="🎬 Film & Editing Events">🎬 Film & Editing Events</option>
                        <option value="💃 Dance Events">💃 Dance Events</option>
                        <option value="🎤 Performance Events">🎤 Performance Events</option>
                        <option value="✍️ Creative & Literary Events">✍️ Creative & Literary Events</option>
                        <option value="🎭 Fun & Engagement Events">🎭 Fun & Engagement Events</option>
                      </select>
                      
                      <div style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)' }}>
                        <label style={{ fontSize: '0.85rem', color: '#aaa', display: 'block', marginBottom: '10px' }}>
                          <i className="fa-solid fa-image" style={{ marginRight: '8px' }}></i> Upload Event Banner (Max 2MB)
                        </label>
                        <input type="file" accept="image/*" onChange={handleImageChange} style={{ width: '100%', fontSize: '0.9rem', color: '#ccc' }}/>
                        {newEvent.image && <img src={newEvent.image} alt="Preview" style={{ marginTop: '15px', width: '100%', height: '120px', objectFit: 'cover', borderRadius: '6px' }} />}
                      </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                      <button type="submit" className="update-btn" style={{ flex: 1, background: 'linear-gradient(135deg, var(--accent-blue), #0d3b7a)' }}>
                        <i className="fa-solid fa-save" style={{ marginRight: '8px' }}></i> {editingId ? "Update Event" : "Create Event"}
                      </button>
                      {editingId && (
                        <button type="button" onClick={handleCancelEdit} className="update-btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff' }}>Cancel</button>
                      )}
                    </div>
                  </form>
                </div>

                {/* List Column */}
                <div className="admin-list-col" style={{ background: 'rgba(0,0,0,0.2)', padding: '25px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h3 style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <i className="fa-solid fa-list" style={{ marginRight: '10px', color: 'var(--accent-red)' }}></i>
                    Manage Existing Events
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '550px', overflowY: 'auto', paddingRight: '5px' }} className="custom-scrollbar">
                    {events.map(event => (
                      <div key={event.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ width: '45px', height: '45px', borderRadius: '8px', background: event.image ? `url(${event.image}) center/cover` : 'linear-gradient(135deg, #444, #222)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0, boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                            {!event.image && "🎫"}
                          </div>
                          <div>
                            <strong style={{ display: 'block', fontSize: '1.05rem', marginBottom: '4px' }}>{event.name}</strong>
                            <span style={{ color: '#aaa', fontSize: '0.85rem' }}><i className="fa-regular fa-calendar" style={{ marginRight: '5px' }}></i>{event.date}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => handleEditEvent(event)} style={{ background: 'rgba(255,255,255,0.1)', width: '35px', height: '35px', borderRadius: '50%', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Edit">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button onClick={() => handleRemoveEvent(event.id)} style={{ background: 'rgba(255,77,77,0.15)', width: '35px', height: '35px', borderRadius: '50%', border: 'none', color: '#ff4d4d', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Delete">
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              <AdminUsersPanel />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
