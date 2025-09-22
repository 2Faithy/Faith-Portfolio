import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Senior Full-Stack Developer / Product Developer",
      company: "ValueGate Consulting",
      period: "Jun 2025 - Present",
      description: [
        "Led a team of 15 developers in building a scalable e-commerce platform using React, Node.js, and MongoDB",
        "Implemented microservices architecture, improving system performance by 40%",
        "Integrated SAAS solutions and real-time notifications",
        "Mentored junior developers and conducted code reviews"
      ]
    },
    {
      title: "Mobile & Mobile App Developer",
      company: "Bincom Dev Center",
      period: "Dec 2023 - Nov 2024",
      description: [
        "Developed cross-platform Citizen Reporting app using React Native and Flutter",
        "Integrated Firebase for real-time data sync and Notivication for activity recognition",
        "Designed intuitive UI/UX, increasing user engagement by 25%",
        "Collaborated with product managers to define feature roadmaps"
      ]
    },
    {
      title: "Web Developer",
      company: "Freelancer",
      period: "July 2021 - Present",
      description: [
        "Built responsive web applications using React and Vue.js",
        "Implemented RESTful APIs with Express and PostgreSQL",
        "Optimized frontend performance, reducing load times by 30%",
        "Contributed to open-source projects and internal component libraries"
      ]
    }
  ];

  return (
    <section className="section" id="experience">
      <h2 className="section-title">Professional Experience</h2>
      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-dot"></div>
            <div className="experience-content">
              <div className="experience-header">
                <h3 className="experience-title">{exp.title}</h3>
                <div className="experience-meta">
                  <span className="experience-company">{exp.company}</span>
                  <span className="experience-period">
                    <Calendar size={16} /> {exp.period}
                  </span>
                </div>
              </div>
              <ul className="experience-description">
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;