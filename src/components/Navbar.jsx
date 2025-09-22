import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import './Navbar.css'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Determine active section based on scroll position
      const sections = ['about', 'skills', 'projects', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Skills', 'Projects', 'Testimonials', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-content">
          <div className="logo-container">
            <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }}>
              &lt;Faith Onwuemeri /&gt;
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="nav-links desktop-only">
            {navItems.map((item) => {
              const itemId = item.toLowerCase();
              return (
                <a
                  key={item}
                  href={`#${itemId}`}
                  className={`nav-link ${activeSection === itemId ? 'active' : ''}`}
                >
                  {item}
                  <span className="link-underline"></span>
                </a>
              );
            })}
          </div>

          {/* Social Links */}
          <div className="social-links desktop-only">
            <a href="#" aria-label="GitHub" className="social-link">
              <Github size={20} />
            </a>
            <a href="#" aria-label="LinkedIn" className="social-link">
              <Linkedin size={20} />
            </a>
            <a href="#" aria-label="Email" className="social-link">
              <Mail size={20} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`mobile-menu-btn mobile-only ${isOpen ? 'open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            {navItems.map((item) => {
              const itemId = item.toLowerCase();
              return (
                <a
                  key={item}
                  href={`#${itemId}`}
                  className={`mobile-nav-link ${activeSection === itemId ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              );
            })}
            
            <div className="mobile-social-links">
              <a href="https://github.com/2Faithy" aria-label="GitHub" className="social-link">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/faith-onwuemeri-207512303/" aria-label="LinkedIn" className="social-link">
                <Linkedin size={24} />
              </a>
              <a href="" aria-label="Email" className="social-link">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;