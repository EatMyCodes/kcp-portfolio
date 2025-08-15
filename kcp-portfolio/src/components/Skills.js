import React from 'react';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const Skills = ({ cvData }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  if (!cvData?.skills) return null;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid" ref={ref}>
          {cvData.skills.map((skillCategory, index) => (
            <div 
              key={index} 
              className={`skill-category ${inView ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <h3>
                <i className={skillCategory.icon}></i> {skillCategory.category}
              </h3>
              <div className="skill-tags">
                {skillCategory.items?.map((skill, skillIndex) => (
                  <span key={skillIndex}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;