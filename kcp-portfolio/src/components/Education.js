import React from 'react';
import { useInView } from 'react-intersection-observer';
import './Education.css';

const Education = ({ cvData }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  if (!cvData?.education) return null;

  const { degree, institution, period, achievements } = cvData.education;

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-content">
          <div className={`education-item ${inView ? 'animate' : ''}`} ref={ref}>
            <div className="education-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="education-details">
              <h3>{degree}</h3>
              <h4>{institution}</h4>
              <p className="education-date">{period}</p>
              <div className="education-achievements">
                {achievements?.map((achievement, index) => (
                  <p key={index}>
                    <i className={achievement.icon}></i> {achievement.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;