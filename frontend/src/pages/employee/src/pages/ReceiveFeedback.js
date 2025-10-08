import React, { useState, useEffect } from "react";
import FeedbackPopup from '../components/FeedbackPopup';
import ProfileDropdown from '../components/ProfileDropdown';
import "./FeedbackReceived.css";

const FeedbackReceived = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [data, setData] = useState([]);

  // Load feedback data from localStorage on component mount
  useEffect(() => {
    const savedFeedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    
    // Convert stored feedback to display format
    const formattedFeedbacks = savedFeedbacks.map(feedback => ({
      month: new Date(feedback.date).toLocaleDateString('en-US', { month: 'long' }),
      year: new Date(feedback.date).getFullYear(),
      authority: feedback.authority,
      dateReceived: feedback.date,
      feedback: feedback.feedback,
      employee: feedback.employee
    }));

    // Add some sample data if no feedback exists
    if (formattedFeedbacks.length === 0) {
      const sampleData = [
        { 
          month: "October", 
          year: 2023, 
          authority: "Manager",
          dateReceived: "2023-10-20",
          feedback: "Great work on the project delivery. Your attention to detail and communication skills have improved significantly. Keep up the excellent work!"
        },
        { 
          month: "February", 
          year: 2024, 
          authority: "Manager",
          dateReceived: "2024-02-15",
          feedback: "Outstanding performance this month. Your leadership skills are developing well. Continue to mentor junior team members."
        },
        { 
          month: "April", 
          year: 2024, 
          authority: "HR",
          dateReceived: "2024-04-10",
          feedback: "Excellent collaboration with cross-functional teams. Your adaptability and problem-solving approach are commendable."
        }
      ];
      setData(sampleData);
    } else {
      setData(formattedFeedbacks);
    }
  }, []);

  // Filter data based on selected filter
  const filteredData = data.filter(item => {
    if (selectedFilter === "All") return true;
    return item.authority === selectedFilter;
  });

  const filterOptions = ["All", "Manager", "HR"];

  const handleRowClick = (feedback) => {
    setSelectedFeedback(feedback);
    setShowFeedbackPopup(true);
  };

  const handleClosePopup = () => {
    setShowFeedbackPopup(false);
    setSelectedFeedback(null);
  };

  return (
    <div className="feedback-card">
      {/* Header bar */}
      <div className="feedback-header">
        <span className="feedback-title">Feedback Received</span>
        <div className="header-actions">
          <div className="notification-icon">🔔</div>
          <ProfileDropdown />
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-container">
        
          <button 
            className="filter-button" 
            onClick={() => setShowFilter(!showFilter)}
          >
            🔽
          </button>
          {showFilter && (
            <div className="filter-dropdown">
             
              {filterOptions.map((option) => (
                <button
                  key={option}
                  className={`filter-option ${
                    selectedFilter === option ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedFilter(option);
                    setShowFilter(false);
                  }}
                >
                  {option === "All" ? "All" : option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <table className="feedback-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>Year</th>
            <th>Authority</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, idx) => (
            <tr 
              key={idx} 
              className="feedback-table-row"
              onClick={() => handleRowClick(item)}
              style={{ cursor: 'pointer' }}
            >
              <td>{item.month}</td>
              <td>{item.year}</td>
              <td>{item.authority}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <FeedbackPopup 
        isOpen={showFeedbackPopup}
        onClose={handleClosePopup}
        feedbackData={selectedFeedback}
      />
    </div>
  );
};

export default FeedbackReceived;
