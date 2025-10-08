import React, { useState } from "react";
import "./SendFeedback.css"; // import the CSS file
import ProfileDropdown from '../components/ProfileDropdown';

export default function SendFeedback() {
  const [formData, setFormData] = useState({
    employee: '',
    feedback: '',
    authority: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.employee || !formData.feedback || !formData.authority) {
      alert('Please fill in all fields');
      return;
    }

    // Store feedback in localStorage
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    const newFeedback = {
      id: Date.now(),
      employee: formData.employee,
      feedback: formData.feedback,
      authority: formData.authority,
      date: new Date().toISOString(),
      status: 'pending'
    };
    
    feedbacks.push(newFeedback);
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    
    // Reset form
    setFormData({
      employee: '',
      feedback: '',
      authority: ''
    });
    
    alert('Feedback submitted successfully!');
  };

  return (
    <div className="feedback-container">
      {/* Header */}
      <div className="feedback-header">
        <h2 className="feedback-title">Send Anonymous Feedback</h2>
        <div className="header-actions">
          <div className="feedback-bell">🔔</div>
          <ProfileDropdown />
        </div>
      </div>

      <p className="feedback-subtitle">Share your anonymous feedback</p>

      <form onSubmit={handleSubmit}>
        {/* Select Employee */}
        <label className="feedback-label">Select the Employee</label>
        <select 
          className="feedback-select"
          name="employee"
          value={formData.employee}
          onChange={handleInputChange}
          required
        >
          <option value="">-- Select Employee --</option>
          <option value="emp1">Employee 1</option>
          <option value="emp2">Employee 2</option>
          <option value="emp3">Employee 3</option>
          <option value="emp4">Employee 4</option>
        </select>

        {/* Feedback */}
        <label className="feedback-label">Feedback</label>
        <textarea
          className="feedback-textarea"
          name="feedback"
          value={formData.feedback}
          onChange={handleInputChange}
          rows={4}
          placeholder="Share your feedback here..."
          required
        ></textarea>

        {/* Select Authority */}
        <label className="feedback-label">Select Authority</label>
        <select 
          className="feedback-select"
          name="authority"
          value={formData.authority}
          onChange={handleInputChange}
          required
        >
          <option value="">-- Select Authority --</option>
          <option value="Manager">Manager</option>
          <option value="HR">HR</option>
          <option value="Team Lead">Team Lead</option>
        </select>

        {/* Submit Button */}
        <button type="submit" className="feedback-button">Submit Feedback</button>
      </form>
    </div>
  );
}
