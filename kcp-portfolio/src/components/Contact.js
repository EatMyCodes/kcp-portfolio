import React from 'react';
import './Contact.css';

const Contact = ({ cvData }) => {
  if (!cvData?.personal?.emails) return null;

  const { emails } = cvData.personal;

  const handleEmailClick = (email, e) => {
    e.preventDefault();
    // Simple bot protection
    setTimeout(() => {
      window.location.href = `mailto:${email}`;
    }, 100);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Work Together</h3>
            <p>I'm always interested in new opportunities and exciting projects. Feel free to reach out!</p>
            <div className="contact-methods">
              {emails.map((email, index) => (
                <a
                  key={index}
                  href={`mailto:${email}`}
                  className="contact-method"
                  onClick={(e) => handleEmailClick(email, e)}
                >
                  <i className="fas fa-envelope"></i>
                  <span>{email}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;