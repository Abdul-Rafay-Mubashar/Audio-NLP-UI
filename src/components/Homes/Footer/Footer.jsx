import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Company Info</h3>
          <ul>
            <li>About Us</li>
            <li>Records</li>
            <li>Carrier</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Features</h3>
          <ul>
            <li>Quiz generation</li>
            <li>Summarized Notes</li>
            <li>Recorded Lectures</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Get in touch</h3>
          <p>Directly touch with team management</p>
          <p className="contact-info">
            <FaEnvelope className="contact-icon" />
            umarzayyar62@gmail.com
          </p>
          <p className="contact-info">
            <FaPhone className="contact-icon" />
            03107168191
          </p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Learning Platform. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;