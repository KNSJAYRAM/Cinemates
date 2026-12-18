import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/mockBackend'
import toast from 'react-hot-toast'
import { auth, googleProvider } from '../firebase'
import { signInWithPopup } from 'firebase/auth'
import './AuthPage.css'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const { login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    const toastId = toast.loading('Authenticating...')
    try {
      const { user, token } = await authService.login(email, password)
      login(user, token)
      toast.success('Welcome back, ' + user.name + '!', { id: toastId })
      navigate('/profile')
    } catch (error) {
      toast.error(error.message, { id: toastId })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    const toastId = toast.loading('Connecting to Google...')
    try {
      const result = await signInWithPopup(auth, googleProvider)
      toast.loading('Syncing profile...', { id: toastId })
      const { user, token } = await authService.googleAuthSync(result.user)
      login(user, token)
      toast.success('Logged in with Google!', { id: toastId })
      navigate('/profile')
    } catch (error) {
      // Handle closed popup or other errors gracefully
      if(error.code !== 'auth/popup-closed-by-user') {
        if (error.code === 'auth/configuration-not-found') {
          toast.error(
            <div>
              <strong>Setup Required:</strong><br/>
              You need to enable "Google Sign-In" inside your Firebase Console (Authentication &gt; Sign-in method).
            </div>,
            { id: toastId, duration: 8000 }
          );
        } else {
          toast.error(error.message, { id: toastId });
        }
      } else {
        toast.dismiss(toastId)
      }
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container intro-fade">
        <div className="auth-hero">
          <div className="auth-hero-content">
            <h2 className="neon-text">Welcome Back</h2>
            <p>Dive back into the world of cinema. Track your films, join events, and discover new stories.</p>
          </div>
        </div>
        
        <div className="auth-form-wrapper">
          <h1>Log In</h1>
          <p className="auth-subtitle">Welcome back! Sign in to continue tracking your films.</p>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group floating">
              <input 
                id="email" 
                type="email" 
                placeholder=" " 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <label htmlFor="email">Email Address</label>
            </div>
            
            <div className="form-group floating">
              <input 
                id="password" 
                type="password" 
                placeholder=" " 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <label htmlFor="password">Password</label>
            </div>
            
            <button type="submit" className="auth-btn" disabled={isLoading}>
              {isLoading ? 'Logging In...' : 'Log In'}
            </button>
            
            <div className="divider">or continue with</div>
            
            <div className="social-logins" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button type="button" className="social-btn" onClick={handleGoogleLogin} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo" style={{ width: '20px' }}/>
                Continue with Google
              </button>
            </div>
            
            <p className="auth-footer">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
      <div className="page-walker">
        <img src="https://media.tenor.com/IfHsyXV4orcAAAAj/studio-ghibli.gif" alt="Walking Ghibli Character" />
      </div>
    </div>
  )
}

export default LoginPage
