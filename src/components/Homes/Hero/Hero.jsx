import React from 'react';
import img1 from '../assets/AI1.png';
import img2 from '../assets/voice1.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1>Keep Your Learning On Track</h1>
          <p>"Revolutionizing learning with the power of voice and AI" is a strong and concise branding line that communicates innovation and the platform's core technology</p>
          <button className="cta-button">Learn More</button>
        </div>
        
        <div className="hero-image">
            <img src={img1} alt="A visual representation of learning with AI and voice" />
        </div>
      </div>
      <div className="feature-grids-container">
        <div className="hero-grid1">
          <div className="hero-card1">
            <div className="hero-number1">1</div>
            <h3>Note Generation</h3>
            <p>Revolutionizing learning with the power of voice and AI</p>
          </div>
        </div>
        <div>
          <img src={img2} alt="Voice Icon" />
        </div>
        <div className="hero-grid2">
          <div className="hero-card2">
            <div className="hero-number2">2</div>
            <h3>Quiz Generation</h3>
            <p>Revolutionizing learning with the power of voice and AI</p>
          </div>
        </div>
      </div>
      <hr className="horizontal-line" />
    </section>
  );
};

export default Hero;