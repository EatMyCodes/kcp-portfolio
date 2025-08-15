import React from 'react';
import { useInView } from 'react-intersection-observer';
import './Experience.css';

const Experience = ({ cvData }) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  if (!cvData?.experience) return null;

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="timeline" ref={ref}>
          {cvData.experience.map((job, index) => (
            <div 
              key={index} 
              className={`timeline-item ${inView ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="timeline-date">{job.period}</div>
              <div className="timeline-content">
                <h3>{job.position}</h3>
                {job.promotion && <p className="promotion">Promoted to: {job.promotion}</p>}
                <h4>{job.company}</h4>
                <ul>
                  {job.tasks?.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
                {job.achievements && (
                  <div className="achievements">
                    <h5>Key Achievements:</h5>
                    <div className="achievement-tags">
                      {job.achievements.map((achievement, achIndex) => (
                        <span key={achIndex}>{achievement}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;