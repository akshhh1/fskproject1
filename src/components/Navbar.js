import React from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeContext';
import DigitalClock from './DigitalClock';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">AKSH</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/counter">Counter</Link></li>
        <li><Link to="/api">API</Link></li>
      </ul>
      <div className="nav-actions">
        <DigitalClock />
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
