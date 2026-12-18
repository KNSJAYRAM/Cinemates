import { Link } from 'react-router-dom'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-video-container">
        {/* Video placeholder: Add your heroes video as public/heroes-video.mp4 */}
        <video
          className="not-found-video"
          autoPlay
          loop
          muted
          playsInline
          poster="/video-placeholder.jpg"
        >
          <source src="/heroes-video.mp4" type="video/mp4" />
          <source src="/heroes-video.webm" type="video/webm" />
        </video>
        <div className="not-found-overlay">
          <div className="not-found-content">
            <h1 className="not-found-title">404</h1>
            <p className="not-found-message">
              This page has left the building. Like a hero disappearing into the sunset.
            </p>
            <Link to="/" className="not-found-btn">Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
