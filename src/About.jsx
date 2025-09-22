import React from 'react';

const About = () => {
  return (
    <section className="section" id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a passionate full-stack developer with expertise in creating modern web 
            applications and mobile solutions. With a strong foundation in both frontend 
            and backend technologies, I bring ideas to life through code.
          </p>
          <p>
            My journey in development spans across various industries, from startups to 
            enterprise solutions. I believe in writing clean, maintainable code and 
            creating user experiences that matter.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies, contributing 
            to open-source projects, or sharing knowledge with the developer community.
          </p>
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-number">30+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat">
            <span className="stat-number">3+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat">
            <span className="stat-number">10+</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat">
            <span className="stat-number">35+</span>
            <span className="stat-label">Technologies</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;