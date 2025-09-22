import React, { useState, useEffect } from 'react';
import { Menu, X, Bot, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import Home from './Home.jsx';
import Refurnish from './assets/images/refurnish.png';
import HussleWise from './assets/images/husslewise.png';
import Ladiva from './assets/images/ladiva.png';
import iotDashboard from './assets/images/iot-dashboard.png';
import FastQueues from './assets/images/fastqueues.png';
import blockchainWallet from './assets/images/blockchain-wallet.png';
import Citizens from './assets/images/citizen.png';
import sarahImage from './assets/images/sarah.png';
import mikeImage from './assets/images/mike.png';
import emilyImage from './assets/images/emily.png';
import NexiChat from './NexiChat.jsx';
import './styles.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showNexiChat, setShowNexiChat] = useState(false);

  const portfolioItems = [
    {
      title: "Refurnish NG",
      category: "Web Development",
      image: Refurnish,
      description: "React Native website with payment integration and real-time authentication",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe", "Firebase"],
      link: "https://github.com/2Faithy/refurnish-ng"
    },
    {
      title: "HussleWise",
      category: "Web Development",
      image: HussleWise,
      description: "Advanced business management with real-time data visualization and sales features",
      technologies: ["React", "D3.js", "Express", "PostgreSQL", "Stripe"],
      link: "https://github.com/2Faithy/HussleWise"
    },
    {
      title: "Ladiva Logistics",
      category: "Web Development",
      image: Ladiva,
      description: "Logistic Website with wordpress and PHP",
      technologies: ["Wordpress", "PHP", "Hostinger", "WebSocket"],
      link: "https://github.com/2Faithy/Ladiva-Logistics"
    },
    {
      title: "TwinRally",
      category: "Product Development",
      image: blockchainWallet,
      description: "SAAS application designed for twins and twin lovers",
      technologies: ["React/Next.js", " Node.js", "PostgreSQL", "Firebase"],
      link: "https://github.com/Valuegate/twinrally"
    },
    {
      title: "Fast Queues",
      category: "Product Development",
      image: FastQueues,
      description: "A Lightweight Digital Queue System for Small Businesses",
      technologies: ["Flutter", "Firebase", "AWS", "Stripe"],
      link: "https://github.com/Valuegate/FastQueues"
    },
    {
      title: "Citizen Reporting App",
      category: "App Development",
      image: Citizens,
      description: "Citizen Reporting App is a community-driven reporting and alert system where citizens can share updates about incidents (fire, theft, accidents, riots, disasters) and authorities can issue real-time announcements (curfews, weather alerts, safety tips). It creates a two-way communication channel between citizens and local authorities, helping communities stay safer, more connected, and better informed.",
      technologies: ["Ionic", "Angular", "Cordova", "Firebase"],
      link: "https://github.com/2Faithy/C.R.S.app"
    }
  ];

  const testimonials = [
    {
      name: "JOSHUA FAYOMI",
      role: "CEO at ValueGate Consulting",
      content: "Exceptional developer with great attention to detail. She always deleivered her projects ahead of schedule with outstanding quality."
    },
    {
      name: "ISAAC ODINAKA FRANKLIN",
      role: "Tutor, Netwalkers NG",
      content: "My Experience working with Faith has been very positive. I always receive quality service from her. I highly recommend this girl to everyone because I think she is one of a kind."
    },
    {
      name: "RAHUL SINGH",
      role: "CTO & Tech Lead at ValueGate Consulting",
      content: "Professional, reliable, and incredibly talented. She transformed our vision into a beautiful, functional reality."
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="portfolio">
      <header className="header">
        <nav className="nav">
          <div className="logo">FaithOnwuemeri</div>
          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li>
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            </li>
            <li>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            </li>
            <li>
              <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
            </li>
            <li>
              <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            </li>
            <li>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
            </li>
            <li>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </li>
          </ul>
          <div className="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </nav>
      </header>

      <main>
        <Home portfolioItems={portfolioItems} testimonials={testimonials} />
      </main>

      <button
        className="nexi-chat-toggle"
        onClick={() => setShowNexiChat(!showNexiChat)}
        style={{ bottom: showScrollTop ? '80px' : '30px' }}
      >
        <Bot size={24} />
      </button>

      {showNexiChat && <NexiChat />}

      <button
        className="scroll-top"
        onClick={scrollToTop}
        style={{ opacity: showScrollTop ? 1 : 0, pointerEvents: showScrollTop ? 'auto' : 'none' }}
      >
        <ArrowUp size={20} />
      </button>

      <footer className="footer">
        <div className="social-links">
          <a href="https://github.com/2Faithy" className="social-link"><Github size={24} /></a>
          <a href="https://www.linkedin.com/in/faith-onwuemeri-207512303/" className="social-link"><Linkedin size={24} /></a>
          <a href="mailto:faithonwuemeri2008@gmail.com" className="social-link"><Mail size={24} /></a>
        </div>
        <p className="footer-text">
          © 2025 Faith Onwuemeri. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;