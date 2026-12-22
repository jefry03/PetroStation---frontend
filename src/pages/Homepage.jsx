import React from 'react';
import { Link } from 'react-router';

function Homepage() {
  return (
    <div className="homepage-container">
      <div className="hero-content">
        <h1>Welcome to Fuel Stations</h1>
        <p>Find the nearest station and check real-time fuel availability</p>
        <Link to="/stations" className="details-button">
          Explore Stations
        </Link>
      </div>
    </div>
  );
}

export default Homepage;