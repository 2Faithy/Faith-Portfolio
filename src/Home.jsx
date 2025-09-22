// src/Home.jsx
import React from 'react';
import { Briefcase, MessageCircle } from 'lucide-react';
import About from './About.jsx';
import Experience from './Experience.jsx';
import Skills from './Skills.jsx';
import PortfolioSection from './Portfolio.jsx';
import Testimonials from './Testimonials.jsx';
import Contact from './Contact.jsx';

const Home = ({ portfolioItems, testimonials }) => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Full-Stack Developer</h1>
          <p className="hero-subtitle">Web & Mobile App Developer | Product Developer</p>
          <p className="hero-description">
            I create exceptional digital experiences through innovative web applications,
            mobile apps, and product solutions. Passionate about clean code, beautiful
            interfaces, and scalable architecture.
          </p>
          <div className="cta-buttons">
            <a href="#portfolio" className="btn btn-primary">
              <Briefcase size={20} />
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              <MessageCircle size={20} />
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section" id="about">
        <About />
      </section>

      {/* Experience Section */}
      <section className="section experience-section" id="experience">
        <Experience />
      </section>

      {/* Skills Section */}
      <section className="section skills-section" id="skills">
        <Skills />
      </section>

      {/* Portfolio Section */}
      <section className="section portfolio-section" id="portfolio">
        <PortfolioSection portfolioItems={portfolioItems} />
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section" id="testimonials">
        <Testimonials testimonials={testimonials} />
      </section>

      {/* Contact Section */}
      <section className="section contact-section" id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default Home;