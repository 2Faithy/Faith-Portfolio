import React from 'react';

const Skills = () => {
  const skills = [
    { name: "React/Next.js", level: 95 },
    { name: "React Native", level: 90 },
    { name: "Node.js", level: 88 },
    { name: "Python", level: 85 },
    { name: "TypeScript", level: 92 },
    { name: "AWS/Cloud", level: 80 },
    { name: "MongoDB", level: 87 },
    { name: "WordPress", level: 83 },
    { name: "PHP", level: 89 },
    { name: "Ionic", level: 93 },
    { name: "Angular", level: 80 },
    { name: "Firebase", level: 87 },
    { name: "Version Control (Git, GitHub, GitLab)", level: 99 },
    { name: "MySQL", level: 96 },
    { name: "Cordova", level: 88 },
    { name: "Talwind", level: 98 },
    { name: "HTML3", level: 98 },
  ];

  return (
    <section className="section" id="skills">
      <h2 className="section-title">Skills & Expertise</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress" 
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;