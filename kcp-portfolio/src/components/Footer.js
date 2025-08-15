import React from 'react';
import './Footer.css';

const Footer = ({ cvData }) => {
  const currentYear = new Date().getFullYear();
  const name = cvData?.personal?.name || 'Kevin Charles Permalino';

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} {name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;