import React from 'react';
import ContactCard from './ContactCard';
import './ContactSection.css';

const ContactSection = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <p className="subtitle">GET IN TOUCH</p>
        <h2>Let's Work Together</h2>
        <p>Have a project in mind? I'd love to hear about it.</p>
      </div>

      <div className="contact-grid">
        <ContactCard label="Email" value="hello@aksh.dev" icon="📧" />
        <ContactCard label="LinkedIn" value="linkedin.com/in/aksh" icon="💼" />
        <ContactCard label="GitHub" value="github.com/aksh" icon="💻" />
      </div>
    </section>
  );
};

export default ContactSection;
