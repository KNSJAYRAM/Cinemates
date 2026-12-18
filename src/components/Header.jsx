import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/logo.png'
import './Header.css'

function Header() {
  const { isAuthenticated, user, logout } = useAuth()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const location = useLocation()

  // FilmGala has its own immersive branded navbar — hide global header there
  if (location.pathname === '/filmgala') return null

  return (
    <header className="header glass-card">
      <div className="header-inner">
        <Link to="/" className="brand-container">
          <img src={logo} alt="CineMates Logo" className="header-logo-icon" />
          <span className="logo" style={{ fontWeight: 900, letterSpacing: '-1px' }}>
            <span style={{ color: 'var(--accent-red)', textShadow: '0 0 15px rgba(255, 45, 45, 0.4)' }}>CINE</span>
            <span style={{ color: 'var(--accent-blue)', textShadow: '0 0 15px rgba(18, 75, 153, 0.4)' }}>MATES</span>
          </span>
        </Link>
        
        <nav className="nav">
          <Link to="/cinevie">Cinevie</Link>
          <Link to="/filmgala">Filmgala</Link>
          <Link to="/events">Events</Link>
          {/* <a href="/#about">Club</a> */}
          <Link to="/team">Core Team</Link>
          {/* <Link to="/gallery">Gallery</Link> */}
        </nav>

        <div className="profile-section">

          {isAuthenticated ? (
            <div className="profile-dropdown-container">
              <button 
                className="profile-avatar-btn" 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                title="Profile"
              >
                <i className="fa-solid fa-user"></i>
              </button>
              
              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <span className="dropdown-name">{user?.name || "Cinemate User"}</span>
                    <span className="dropdown-email">{user?.email || "user@cinemates.com"}</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/profile" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                    <i className="fa-solid fa-id-card"></i> Profile Dashboard
                  </Link>
                  <button onClick={logout} className="dropdown-item logout-item">
                    <i className="fa-solid fa-right-from-bracket"></i> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="action-btn" style={{ textDecoration: 'none' }}>Login / Signup</Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
