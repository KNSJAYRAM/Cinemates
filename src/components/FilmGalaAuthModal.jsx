import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { authService } from '../services/mockBackend';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './FilmGalaAuthModal.css';

const FilmGalaAuthModal = ({ onClose }) => {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading(tab === 'login' ? 'Authenticating...' : 'Creating account...');
    try {
      let result;
      if (tab === 'login') {
        result = await authService.login(email, password);
      } else {
        if (!name.trim()) throw new Error('Please enter your name');
        result = await authService.register(name, email, password);
      }
      login(result.user, result.token);
      toast.success(
        tab === 'login'
          ? `Welcome back, ${result.user.name}!`
          : `Welcome to FilmGala, ${result.user.name}!`,
        { id: toastId }
      );
      onClose();
    } catch (err) {
      toast.error(err.message, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    const toastId = toast.loading('Connecting to Google...');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      toast.loading('Syncing profile...', { id: toastId });
      const { user, token } = await authService.googleAuthSync(result.user);
      login(user, token);
      toast.success('Logged in with Google!', { id: toastId });
      onClose();
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        toast.error(err.message, { id: toastId });
      } else {
        toast.dismiss(toastId);
      }
    }
  };

  return createPortal(
    <div className="fga-overlay" onClick={onClose}>
      <div className="fga-modal" onClick={(e) => e.stopPropagation()}>

        {/* Gold accent bar */}
        <div className="fga-accent-bar" />

        {/* Close */}
        <button className="fga-close" onClick={onClose} aria-label="Close">✕</button>

        {/* Header */}
        <div className="fga-header">
          <div className="fga-brand">
            <span className="fga-brand-film">FILM</span>
            <span className="fga-brand-gala">GALA</span>
            <span className="fga-brand-year">2026</span>
          </div>
          <p className="fga-header-sub">
            {tab === 'login' ? 'Welcome back to the Gala' : 'Join the cinematic experience'}
          </p>
        </div>

        {/* Tab switcher */}
        <div className="fga-tabs">
          <button
            className={`fga-tab${tab === 'login' ? ' active' : ''}`}
            onClick={() => setTab('login')}
          >Log In</button>
          <button
            className={`fga-tab${tab === 'signup' ? ' active' : ''}`}
            onClick={() => setTab('signup')}
          >Sign Up</button>
          <div className={`fga-tab-line${tab === 'signup' ? ' right' : ''}`} />
        </div>

        {/* Form */}
        <form className="fga-form" onSubmit={handleEmailAuth}>
          {tab === 'signup' && (
            <div className="fga-field">
              <label htmlFor="fga-name">Full Name</label>
              <input
                id="fga-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                required
                autoComplete="name"
              />
            </div>
          )}
          <div className="fga-field">
            <label htmlFor="fga-email">Email Address</label>
            <input
              id="fga-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div className="fga-field">
            <label htmlFor="fga-password">Password</label>
            <input
              id="fga-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            />
          </div>

          <button
            type="submit"
            className={`fga-submit${loading ? ' loading' : ''}`}
            disabled={loading}
          >
            {loading && <span className="fga-spinner" />}
            {loading
              ? (tab === 'login' ? 'Logging in…' : 'Creating account…')
              : (tab === 'login' ? 'LOG IN' : 'CREATE ACCOUNT')}
            {!loading && <span className="fga-arrow">→</span>}
          </button>
        </form>

        {/* Divider */}
        <div className="fga-divider"><span>or continue with</span></div>

        {/* Google */}
        <button className="fga-google-btn" onClick={handleGoogle} type="button">
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            width="20"
          />
          Continue with Google
        </button>

        {/* Switch tab */}
        <p className="fga-footer">
          {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            className="fga-switch"
            onClick={() => setTab(tab === 'login' ? 'signup' : 'login')}
          >
            {tab === 'login' ? 'Sign Up' : 'Log In'}
          </button>
        </p>

        {/* Cross-platform note */}
        <div className="fga-cross-note">
          <span className="fga-cross-icon">🔗</span>
          One account · Cinemates · FilmGala · Cinevie
        </div>

      </div>
    </div>,
    document.body
  );
};

export default FilmGalaAuthModal;
