// src/components/Feedback/Feedback.js
import React, { useState } from 'react';
import './Feedback.css';

const Feedback = () => {
  const [feedback, setFeedback] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
    setFeedback('');
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <section className="feedback">
      <div className="feedback-container">
        <h2>Feedback</h2>
        <p>Your Feedback Helps Us to improve our product continuously</p>
        
        <form onSubmit={handleSubmit}>
          <textarea 
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Share your thoughts..."
            required
          />
          <button type="submit" className="submit-button">Submit</button>
        </form>
      </div>

      {/* Custom Styled Modal */}
      {showModal && (
        <div className="feedback-modal-overlay">
          <div className="feedback-modal">
            <div className="modal-content">
              <h3>Thank You!</h3>
              <p>We appreciate your feedback.</p>
              <button onClick={closeModal} className="modal-close-button">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Feedback;