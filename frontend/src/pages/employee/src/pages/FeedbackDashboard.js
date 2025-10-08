import React from 'react';
import { Link } from 'react-router-dom';
import './FeedbackDashboard.css';

const FeedbackDashboard = () => {
  return (
    <div className="feedback-dashboard">
      <div className="feedback-header">
        <h1 className="feedback-title">Feedback Center</h1>
        <p className="feedback-subtitle">Manage your feedback and reviews</p>
      </div>

      <div className="feedback-actions">
        <Link to="/feedback/send" className="feedback-action-card">
          <div className="action-icon">📩</div>
          <h3>Send Feedback</h3>
          <p>Submit anonymous feedback to colleagues</p>
        </Link>

        <Link to="/feedback/receive" className="feedback-action-card">
          <div className="action-icon">📥</div>
          <h3>Receive Feedback</h3>
          <p>View feedback you've received</p>
        </Link>
      </div>
    </div>
  );
};

export default FeedbackDashboard;
