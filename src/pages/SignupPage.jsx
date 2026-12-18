import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/mockBackend'
import toast from 'react-hot-toast'
import { auth, googleProvider } from '../firebase'
import { signInWithPopup } from 'firebase/auth'
import './AuthPage.css'

function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const { login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    const toastId = toast.loading('Creating your account...')
    try {
      const { user, token } = await authService.register(name, email, password)
      login(user, token)
      toast.success('Account created successfully!', { id: toastId })
      navigate('/profile')
    } catch(error) {
      toast.error(error.message, { id: toastId })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    const toastId = toast.loading('Connecting to Google...')
    try {
      const result = await signInWithPopup(auth, googleProvider)
      toast.loading('Syncing profile...', { id: toastId })
      const { user, token } = await authService.googleAuthSync(result.user)
      login(user, token)
      toast.success('Signed up with Google!', { id: toastId })
      navigate('/profile')
    } catch (error) {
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
        <div className="auth-hero" style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=1200')`
        }}>
          <div className="auth-hero-content">
            <h2 className="neon-text">Join Cinemates</h2>
            <p>Become part of a passionate community of film lovers. Start your journey today.</p>
          </div>
        </div>
        
        <div className="auth-form-wrapper">
          <h1>Sign Up</h1>
          <p className="auth-subtitle">Create an account to start tracking and sharing.</p>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group floating">
              <input 
                id="name" 
                type="text" 
                placeholder=" " 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
              <label htmlFor="name">Display Name</label>
            </div>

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
                minLength={8}
              />
              <label htmlFor="password">Password (min 8 chars)</label>
            </div>
            
            <button type="submit" className="auth-btn" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Account'}
            </button>
            
            <div className="divider">or sign up with</div>
            
            <div className="social-logins" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button type="button" className="social-btn" onClick={handleGoogleSignup} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo" style={{ width: '20px' }}/>
                Continue with Google
              </button>
            </div>
            
            <p className="auth-footer">
              Already have an account? <Link to="/login">Log in</Link>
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

export default SignupPage
