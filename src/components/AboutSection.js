import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-image-container">
        <img src="/images/portfolio1.jpeg" alt="Working Developer" className="about-img" />
      </div>
      <div className="about-content">
        <h2>About Me</h2>
        <p>I am a passionate software developer building clean, user-friendly, and modern web applications. Currently focusing on mastering full-stack capabilities with React and Node.js.</p>
        <p>This portfolio is built to showcase my learning journey, featuring components crafted with React patterns like context, reducers, and effects.</p>
      </div>
    </section>
  );
};

export default AboutSection;
