import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { auth } from '../firebase';
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { authService, registrationService } from '../services/mockBackend';
import { initialClubEvents } from '../pages/EventsPage';
import { useAuth } from '../context/AuthContext';
import FilmGalaAdminPanel from './FilmGalaAdminPanel';
import toast from 'react-hot-toast';
import './FilmGalaDashboard.css';

const BASE_TABS = [
  { id: 'overview',       icon: '◈', label: 'Overview'         },
  { id: 'registrations',  icon: '🎟', label: 'My Registrations' },
  { id: 'settings',       icon: '⚙', label: 'Settings'         },
];
const ADMIN_TAB = { id: 'admin', icon: '🔐', label: 'Admin Portal' };

const FilmGalaDashboard = ({ onClose, initialTab = 'overview' }) => {
  const { user, logout, updateSessionUser } = useAuth();
  const isAdmin = user?.role === 'admin';
  const TABS = isAdmin ? [...BASE_TABS, ADMIN_TAB] : BASE_TABS;
  const [activeTab, setActiveTab] = useState(initialTab);
  const [registrations, setRegistrations] = useState([]);
  const [regsLoading, setRegsLoading] = useState(false);

  // Settings state
  const [profileName, setProfileName] = useState(user?.name || '');
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const fetchRegistrations = useCallback(async () => {
    if (!user) return;
    setRegsLoading(true);
    try {
      const regDocs = await registrationService.getUserRegistrations(user.id);
      // Map to event data — check initialClubEvents first, then fall back to id only
      const hydrated = regDocs.map((reg) => {
        const evData = initialClubEvents.find((e) => e.id === reg.eventId);
        return {
          registrationId: reg.id,
          registeredAt: reg.registered_at,
          ...(evData || { id: reg.eventId, name: 'Event #' + reg.eventId, date: '—', venue: '—', category: '—' }),
        };
      });
      setRegistrations(hydrated);
    } catch (e) {
      console.error(e);
    } finally {
      setRegsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (activeTab === 'registrations') fetchRegistrations();
  }, [activeTab, fetchRegistrations]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authService.updateProfile(user.id, { name: profileName });
      updateSessionUser({ ...user, name: profileName });
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      return toast.error('New passwords do not match.');
    }
    setSaving(true);
    const toastId = toast.loading('Updating password…');
    try {
      const credential = EmailAuthProvider.credential(user.email, passwords.current);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, passwords.next);
      toast.success('Password updated!', { id: toastId });
      setPasswords({ current: '', next: '', confirm: '' });
    } catch (err) {
      toast.error(err.message, { id: toastId });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelRegistration = async (registrationId) => {
    if (!window.confirm('Cancel this registration?')) return;
    try {
      await registrationService.cancelRegistration(registrationId);
      toast.success('Registration cancelled.');
      fetchRegistrations();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const initials = user?.name
    ? user.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return createPortal(
    <div className="fgd-overlay" onClick={onClose}>
      <div className={`fgd-panel${activeTab === 'admin' ? ' fgd-admin-mode' : ''}`} onClick={(e) => e.stopPropagation()}>

        {/* ── Sidebar ── */}
        <aside className="fgd-sidebar">
          {/* Avatar */}
          <div className="fgd-avatar-wrap">
            <div className="fgd-avatar">
              {user?.profile_picture
                ? <img src={user.profile_picture} alt="avatar" />
                : <span>{initials}</span>}
            </div>
            <div className="fgd-user-info">
              <p className="fgd-user-name">{user?.name || 'Cinemate'}</p>
              <p className="fgd-user-email">{user?.email}</p>
              {user?.role === 'admin' && <span className="fgd-admin-badge">Admin</span>}
            </div>
          </div>

          {/* Nav */}
          <nav className="fgd-nav">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`fgd-nav-btn${activeTab === t.id ? ' active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                <span className="fgd-nav-icon">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <button className="fgd-logout-btn" onClick={logout}>
            ↩ Logout
          </button>
        </aside>

        {/* ── Main ── */}
        <main className="fgd-main">

          {/* Close */}
          <button className="fgd-close" onClick={onClose} aria-label="Close">✕</button>

          {/* ── OVERVIEW ── */}
          {activeTab === 'overview' && (
            <div className="fgd-section">
              <p className="fgd-section-label">OVERVIEW</p>
              <h2 className="fgd-section-title">Your Dashboard</h2>

              <div className="fgd-stats">
                <div className="fgd-stat-card">
                  <span className="fgd-stat-icon">🎟️</span>
                  <span className="fgd-stat-val">{registrations.length || '–'}</span>
                  <span className="fgd-stat-lbl">Registrations</span>
                </div>
                <div className="fgd-stat-card">
                  <span className="fgd-stat-icon">✅</span>
                  <span className="fgd-stat-val" style={{ color: '#2ed573' }}>Active</span>
                  <span className="fgd-stat-lbl">Membership</span>
                </div>
                <div className="fgd-stat-card">
                  <span className="fgd-stat-icon">🔗</span>
                  <span className="fgd-stat-val" style={{ fontSize: '1rem' }}>3 Sites</span>
                  <span className="fgd-stat-lbl">Linked Platforms</span>
                </div>
              </div>

              <div className="fgd-platform-pills">
                <span className="fgd-pill">
                  <span style={{ color: 'var(--accent-red, #ff2d2d)' }}>CINE</span>
                  <span style={{ color: '#38bdf8' }}>MATES</span>
                </span>
                <span className="fgd-pill-sep">·</span>
                <span className="fgd-pill" style={{ color: '#f9921c' }}>FILM GALA 2026</span>
                <span className="fgd-pill-sep">·</span>
                <span className="fgd-pill" style={{ color: '#facc15' }}>CINEVIE</span>
              </div>

              <p className="fgd-platform-note">
                Your account is unified across all platforms. Registrations from any site appear here.
              </p>

              <button
                className="fgd-cta-btn"
                onClick={() => setActiveTab('registrations')}
              >
                View My Registrations →
              </button>
            </div>
          )}

          {/* ── MY REGISTRATIONS ── */}
          {activeTab === 'registrations' && (
            <div className="fgd-section">
              <p className="fgd-section-label">REGISTRATIONS</p>
              <h2 className="fgd-section-title">My Events</h2>
              <p className="fgd-section-sub">
                All registrations across FilmGala, Cinemates &amp; Cinevie — unified in one place.
              </p>

              {regsLoading ? (
                <div className="fgd-loading">
                  <span className="fgd-spin" />
                  <p>Loading registrations…</p>
                </div>
              ) : registrations.length === 0 ? (
                <div className="fgd-empty">
                  <span className="fgd-empty-icon">🎟️</span>
                  <p>No registrations yet.</p>
                  <span>Register for events and they'll appear here.</span>
                </div>
              ) : (
                <div className="fgd-reg-list">
                  {registrations.map((evt) => (
                    <div key={evt.registrationId} className="fgd-reg-card">
                      {evt.image && (
                        <img src={evt.image} alt={evt.name} className="fgd-reg-img" />
                      )}
                      <div className="fgd-reg-info">
                        <span className="fgd-reg-category">{evt.category}</span>
                        <h4 className="fgd-reg-name">{evt.name}</h4>
                        <p className="fgd-reg-meta">
                          📅 {evt.date} &nbsp;·&nbsp; 📍 {evt.venue}
                        </p>
                      </div>
                      <button
                        className="fgd-cancel-btn"
                        onClick={() => handleCancelRegistration(evt.registrationId)}
                        title="Cancel Registration"
                      >✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="fgd-section">
              <p className="fgd-section-label">SETTINGS</p>
              <h2 className="fgd-section-title">Account Settings</h2>

              <div className="fgd-settings-grid">
                {/* Edit Profile */}
                <div className="fgd-settings-card">
                  <h3 className="fgd-settings-heading">Edit Profile</h3>
                  <form onSubmit={handleSaveProfile} className="fgd-form">
                    <div className="fgd-field-row">
                      <label>Display Name</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="fgd-field-row">
                      <label>Email <span className="fgd-field-note">(cannot be changed)</span></label>
                      <input type="email" value={user?.email || ''} disabled />
                    </div>
                    <button type="submit" className="fgd-save-btn" disabled={saving}>
                      {saving ? 'Saving…' : 'Save Changes'}
                    </button>
                  </form>
                </div>

                {/* Change Password */}
                <div className="fgd-settings-card">
                  <h3 className="fgd-settings-heading" style={{ color: '#f9921c' }}>Change Password</h3>
                  <form onSubmit={handleChangePassword} className="fgd-form">
                    <div className="fgd-field-row">
                      <label>Current Password</label>
                      <input
                        type="password"
                        value={passwords.current}
                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                        required
                      />
                    </div>
                    <div className="fgd-field-row">
                      <label>New Password</label>
                      <input
                        type="password"
                        value={passwords.next}
                        onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                        required
                        minLength={8}
                      />
                    </div>
                    <div className="fgd-field-row">
                      <label>Confirm New Password</label>
                      <input
                        type="password"
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                        required
                        minLength={8}
                      />
                    </div>
                    <button
                      type="submit"
                      className="fgd-save-btn"
                      style={{ background: 'linear-gradient(135deg,#f9921c,#cc6600)' }}
                      disabled={saving}
                    >
                      {saving ? 'Updating…' : 'Update Password'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ADMIN */}
          {activeTab === 'admin' && isAdmin && (
            <FilmGalaAdminPanel />
          )}

        </main>
      </div>
    </div>,
    document.body
  );
};

export default FilmGalaDashboard;
