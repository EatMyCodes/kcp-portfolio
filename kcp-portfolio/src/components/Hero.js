import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = ({ cvData }) => {
  const subtitleRef = useRef(null);

  useEffect(() => {
    const typeWriter = (element, text, speed = 80) => {
      if (!element || !text) return;
      
      let i = 0;
      element.innerHTML = '';
      
      const type = () => {
        if (i < text.length) {
          element.innerHTML += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      };
      type();
    };

    const timer = setTimeout(() => {
      if (subtitleRef.current && cvData?.personal?.title) {
        typeWriter(subtitleRef.current, cvData.personal.title);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [cvData]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadCV = () => {
    // Use the public URL to access the PDF
    const pdfUrl = `${process.env.PUBLIC_URL || ''}/KevinCharlesPermalino_CV.pdf`;
    
    // Create a temporary link and click it to trigger download
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'KevinCharlesPermalino_CV.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    
    // Append to DOM, click, then remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!cvData?.personal) return null;

  const { name, title, description } = cvData.personal;
  const firstName = name?.split(' ')[0];
  const lastName = name?.split(' ').slice(-1)[0];

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>
          {firstName} <span className="highlight">{lastName}</span>
        </h1>
        <h2 ref={subtitleRef}>{title}</h2>
        <p>{description}</p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => scrollToSection('contact')}
          >
            Get In Touch
          </button>
          <button 
            className="btn btn-secondary"
            onClick={handleDownloadCV}
          >
            <i className="fas fa-download"></i> Download CV
          </button>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;