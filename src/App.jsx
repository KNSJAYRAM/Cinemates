import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import EventsPage from './pages/EventsPage'
import ProfilePage from './pages/ProfilePage'
import SignupPage from './pages/SignupPage'
import TeamPage from './pages/TeamPage'
import NotFoundPage from './pages/NotFoundPage'
import CineviePage from './pages/CineviePage'
import FilmgalaPage from './pages/FilmgalaPage'
import GalleryPage from './pages/GalleryPage'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ style: { background: '#111', color: '#fff', border: '1px solid #333' } }} />
      <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        
        <Route path="team" element={<TeamPage />} />
        <Route path="cinevie" element={<CineviePage />} />
        <Route path="filmgala" element={<FilmgalaPage />} />
        <Route path="gallery" element={<GalleryPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
