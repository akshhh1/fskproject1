import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="sticky-footer" title="Rule 2 - Sticky Footer">
      <div className="footer-content">
        <div className="footer-logo">AKSH</div>

        <div className="footer-socials">
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
        </div>

      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Aksh. All rights reserved. Designed with passion.</p>
      </div>
    </footer>
  );
};

export default Footer;
