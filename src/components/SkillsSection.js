import React from 'react';
import './SkillsSection.css';

const SkillsSection = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-header">
        <p className="subtitle">MY EXPERTISE</p>
        <h2>Skills & Technologies</h2>
        <p>Technologies I work with to bring ideas to life.</p>
      </div>
      <div className="skills-grid">
        <div className="skill-card">
          <div className="skill-icon">🖥️</div>
          <h4>Frontend</h4>
          <p>React, Next.js, Vue, TypeScript, Tailwind CSS</p>
        </div>

        <div className="skill-card">
          <div className="skill-icon">⚙️</div>
          <h4>Backend</h4>
          <p>Node.js, Express, Python, REST APIs, GraphQL</p>
        </div>

        <div className="skill-card">
          <div className="skill-icon">🗄️</div>
          <h4>Database</h4>
          <p>MongoDB, PostgreSQL, Redis, Firebase, Supabase</p>
        </div>

        <div className="skill-card">
          <div className="skill-icon">🛠️</div>
          <h4>Tools & DevOps</h4>
          <p>Git, Docker, AWS, CI/CD, Figma, VS Code</p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
