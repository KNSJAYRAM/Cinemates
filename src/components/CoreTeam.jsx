import React from 'react';
import './CoreTeam.css';

const CORE_TEAM = [
  { name: 'Durgesh', role: 'Convenor', linkedin: '#', instagram: 'https://www.instagram.com/durgesh_ssd?igsh=MWk1ZzZrMmFkM2d6Yg%3D%3D' },
  { name: 'Farhaan', role: 'Co-convenor', linkedin: '#', instagram: 'https://www.instagram.com/_farhaan_0712?igsh=cXd6bTVsOGZzOG56' },
  { name: 'Amuktha', role: 'Co-convenor', linkedin: '#', instagram: 'https://www.instagram.com/amuktha_polu?igsh=MXR3Y3N1a3l5NTZrdA%3D%3D' },
  { name: 'Sahasra', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/grandhesahasra?igsh=dG56bmdnbzVvbnRz' },
  { name: 'Roselin', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/_roselin_gc?igsh=ZXRueTk2cTE3aW91' },
  { name: 'Lohith', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/lohith__.kumar?igsh=MWV1azFweDBsaTNkMw%3D%3D' },
  { name: 'Navyatha', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/kalla.navyatha?igsh=MW11NGZodmJnZWwxcg%3D%3D' },
  { name: 'Pranav', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/pranav._1501_?igsh=MXdtNjM5eTlrN2M4Ng%3D%3D' },
  { name: 'Kieerti', role: 'Core Team', linkedin: '#', instagram: 'https://www.instagram.com/kittuzzz._?igsh=MTNkdXdmaGpnZmNnMg%3D%3D' },
];

const WEB_DEV_TEAM = [
  { name: 'Kanamarlapudi Naga Sai Jayram', linkedin: '#', instagram: 'https://www.instagram.com/jayram_2007' },
  { name: 'Mahesh Balaji Nagireddy', linkedin: '#', instagram: 'https://www.instagram.com/mahesh_nagireddy30' }
];

const CoreTeam = () => {
  return (
    <section className="core-team-section">
      <div className="section-header">
        <h2 className="neon-text">Core Team</h2>
        <p>The visionaries behind Cinemates</p>
      </div>
      <div className="team-grid">
        {CORE_TEAM.map((member, index) => (
          <div key={index} className="team-card glass-card">
            <div className="profile-img-placeholder">
              <span>{member.name[0]}</span>
            </div>
            <h3>{member.name}</h3>
            <p className="role">{member.role}</p>
            <div className="social-links">
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="category-pill-container">
        <div className="category-pill accent-red">WEBSITE</div>
      </div>

      <div className="team-grid">
        {WEB_DEV_TEAM.map((dev, index) => (
          <div key={index} className="team-card glass-card">
            <div className="profile-img-placeholder">
              <span>{dev.name[0]}</span>
            </div>
            <h3>{dev.name}</h3>
            <p className="role">Website Developer</p>
            <div className="social-links">
              <a href={dev.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href={dev.instagram} target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreTeam;
