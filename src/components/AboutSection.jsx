import './AboutSection.css'

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-bento-grid">
        
        {/* Main Title Span */}
        <div className="bento-item title-card glass-card">
          <h2 className="neon-text about-title">THE CINEMATES VISION</h2>
          <h3 className="about-subtitle">"Frames that speak. Stories that stay."</h3>
        </div>

        {/* Text Details */}
        <div className="bento-item text-card glass-card">
          <p>
            Cinemates SRM AP is a creative film club that brings together passionate storytellers, filmmakers, writers, and artists under one platform. It serves as a space where ideas take shape, creativity thrives, and students collaborate to bring stories to life through the art of cinema.

Driven by the vision to create, learn, and inspire, Cinemates encourages innovation, teamwork, and self-expression. From scripting and filming to editing and performance, the club provides opportunities for members to explore every aspect of filmmaking and showcase their talent.

More than just a club, Cinemates is a community that believes in the power of storytelling to reflect emotions, ideas, and reality—empowering students to turn their passion into purpose.
          </p>
          <p>
            Join us for three intensive days of screenings, masterclasses, and competitive 
            arenas. It isn't just a festival—it's the epicenter for emerging cinematic voices.
          </p>
        </div>

        {/* Cinematic Imagery */}
        <div className="bento-item feature-image-card">
          <img src="16.jpeg" alt="Cinematic Setup 1" className="bento-img" loading="lazy" />
        </div>

        {/* <div className="bento-item secondary-image-card">
          <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600" alt="Cinematic Setup 2" className="bento-img" />
        </div> */}

        {/* Stats Section */}
        {/* <div className="bento-item stats-card glass-card">
          <div className="stat-group">
            <div className="stat-item">
              <span className="stat-number neon-text">50+</span>
              <span className="stat-label">Films Screened</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number neon-text">3 Days</span>
              <span className="stat-label">Of Immersion</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number neon-text">5000+</span>
              <span className="stat-label">Attendees</span>
            </div>
          </div>
        </div> */}

      </div>
    </section>
  )
}

export default AboutSection
