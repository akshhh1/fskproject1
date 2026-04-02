import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="availability-badge">
          <span className="dot"></span> Available for Freelance Work
        </div>
        <h1 className="headline">I Craft Digital Experiences That Inspire</h1>
        <p className="subline">
          Full-stack developer & designer specializing in building beautiful, high-performance web applications that solve real problems.
        </p>


        <div className="hero-stats">
          <div className="stat-item">
            <h3>5+</h3>
            <p>Projects Delivered</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>10+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>75%</h3>
            <p>Client Satisfaction</p>
          </div>
        </div>
      </div>
      
      <div className="hero-visual">
        <div className="avatar-container">
          <img src="https://via.placeholder.com/400" alt="Avatar" className="avatar-img" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
