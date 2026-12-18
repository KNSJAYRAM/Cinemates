import React, { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import LoadingScreen from './LoadingScreen'
import IntroAnimation from './IntroAnimation'
import ClickEffect from './ClickEffect'
import Footer from './Footer'
import FloatingSupportBtn from './FloatingSupportBtn'
import './Layout.css'

function Layout() {
  const [loading, setLoading] = useState(true)
  const [introing, setIntroing] = useState(false)
  const location = useLocation()
  const isFilmgala = location.pathname.startsWith('/filmgala')

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false)
      setIntroing(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isFilmgala) {
      document.documentElement.style.backgroundColor = '#000'
      document.body.style.backgroundColor = '#000'
    } else {
      document.documentElement.style.backgroundColor = ''
      document.body.style.backgroundColor = ''
    }
  }, [isFilmgala])

  return (
    <div className="layout">
      {/* Animated Background System - conditionally hidden for FilmGala */}
      {!isFilmgala && (
        <div className="animated-background">
          <div className="star-layer stars-1"></div>
          <div className="star-layer stars-2"></div>
          <div className="star-layer stars-3"></div>
          <div className="grid-overlay"></div>
          <div className="glow-orb orb-primary"></div>
          <div className="glow-orb orb-secondary"></div>
          <div className="glow-orb orb-accent"></div>
          <div className="glow-orb orb-floating"></div>
        </div>
      )}

      {loading && <LoadingScreen />}
      {introing && <IntroAnimation onComplete={() => setIntroing(false)} />}
      
      {!loading && !introing && (
        <div className="app-content intro-fade">
          <ClickEffect />
          <Header />
          <main className="layout-main">
            <Outlet />
          </main>
          <Footer />
          <FloatingSupportBtn />
        </div>
      )}
    </div>
  )
}

export default Layout
