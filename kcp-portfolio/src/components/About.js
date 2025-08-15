import React from 'react';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = ({ cvData }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  if (!cvData?.personal) return null;

  const { aboutText, stats } = cvData.personal;

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content" ref={ref}>
          <div className={`about-text ${inView ? 'animate' : ''}`}>
            {aboutText?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className={`stats ${inView ? 'animate' : ''}`}>
            {stats?.map((stat, index) => (
              <div key={index} className="stat-item" style={{ animationDelay: `${index * 0.2}s` }}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;