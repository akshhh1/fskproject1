import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import LoginForm from './components/LoginForm';
import CounterApp from './components/CounterApp';
import ApiDemo from './components/ApiDemo';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HeroSection />} />
              <Route path="/about" element={<AboutSection />} />
              <Route path="/skills" element={<SkillsSection />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/counter" element={<CounterApp />} />
              <Route path="/api" element={<ApiDemo />} />
            </Routes>
          </main>
          <Footer />

        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
