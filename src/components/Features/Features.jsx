// src/components/Features/Features.js
import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      title: "Notes Summarization",
      description: "Every Lecture Should be summarized for better understanding"
    },
    {
      title: "Quiz Generation",
      description: "You can Practice your skills using best feature of Quiz generation."
    },
    {
      title: "Learn More Skills",
      description: "Learning new skills is a great way to grow personally and professionally"
    },
    {
      title: "Recorded Lectures",
      description: "Access your lectures anytime for revision"
    }
  ];

  return (
    <section className="features">
      <div className="features-container">
        <h2>Features for You</h2>
        <h3 className="subtitle">Key Features</h3>
        <p className="description">Learning new skills is a great way to grow personally and professionally</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-number">{index + 1}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;