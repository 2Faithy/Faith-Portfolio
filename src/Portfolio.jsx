import React from 'react';
import { ExternalLink } from 'lucide-react';

const PortfolioSection = ({ portfolioItems }) => {
  return (
    <section className="section" id="portfolio">
      <h2 className="section-title">Featured Projects</h2>
      <div className="portfolio-grid">
        {portfolioItems.map((item, index) => (
          <div key={index} className="portfolio-item">
            <img 
              src={item.image} 
              alt={item.title} 
              className="portfolio-image"
            />
            <div className="portfolio-content">
              <div className="portfolio-category">{item.category}</div>
              <h3 className="portfolio-title">{item.title}</h3>
              <p className="portfolio-description">{item.description}</p>
              <div className="tech-stack">
                {item.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={item.link} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                <ExternalLink size={16} />
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;