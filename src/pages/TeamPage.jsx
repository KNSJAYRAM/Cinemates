import React from 'react';
import CoreTeam from '../components/CoreTeam';
import './HomePage.css'; // Reuse existing styles if needed, or we can create TeamPage.css

function TeamPage() {
  return (
    <div className="home-page" style={{ minHeight: '100vh', paddingTop: '100px' }}>


      <div className="home-content">
        <CoreTeam />
      </div>
      <div className="page-walker">
        <img src="https://media.tenor.com/IfHsyXV4orcAAAAj/studio-ghibli.gif" alt="Walking Ghibli Character" />
      </div>

    </div>
  );
}

export default TeamPage;
