import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import './Dashboard.css';
import SumeruLogo from '../../../assets/Sumeru_Logo.png';

const Dashboard = () => {
  const location = useLocation();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  // Keep Feedback menu open when you're already inside a feedback route
  useEffect(() => {
    if (location.pathname.startsWith('/feedback')) {
      setFeedbackOpen(true);
    } else {
      setFeedbackOpen(false);
    }
  }, [location.pathname]);

  // Keep Leave menu open when you're already inside a leave route
  useEffect(() => {
    if (location.pathname.startsWith('/leave') || location.pathname.startsWith('/leave-history') || location.pathname.startsWith('/time-off')) {
      setLeaveOpen(true);
    } else {
      setLeaveOpen(false);
    }
  }, [location.pathname]);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo-section">
          <img 
            src={SumeruLogo} 
            alt="SUMERU DIGITAL" 
            className="logo-image"
          />
        </div>
        
        <nav className="navigation">
          {/* Dashboard */}
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">⊞</div>
            <span>Dashboard</span>
          </NavLink>

          {/* Insights */}
          <NavLink 
            to="/insights"
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">📈</div>
            <span>Insights</span>
          </NavLink>

          {/* Feedback (expandable) */}
          <div
            className={`nav-item ${
              (feedbackOpen || location.pathname.startsWith('/feedback')) ? 'active' : ''
            }`}
            onClick={() => setFeedbackOpen(!feedbackOpen)}
          >
            <div className="nav-icon">💬</div>
            <span>Feedback</span>
          </div>

          {feedbackOpen && (
            <div className="submenu">
              <NavLink 
                to="/feedback/send"
                className={({ isActive }) => isActive ? "submenu-item active-sub" : "submenu-item"}
              >
                📩 Send Feedback
              </NavLink>
              <NavLink 
                to="/feedback/receive"
                className={({ isActive }) => isActive ? "submenu-item active-sub" : "submenu-item"}
              >
                📥 Receive Feedback
              </NavLink>
            </div>
          )}

          {/* Members */}
          <NavLink 
            to="/members"
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">👥</div>
            <span>Members</span>
          </NavLink>

          {/* Leave (expandable) */}
          <div
            className={`nav-item ${
              (leaveOpen || location.pathname.startsWith('/leave') || location.pathname.startsWith('/leave-history')) ? 'active' : ''
            }`}
            onClick={() => setLeaveOpen(!leaveOpen)}
          >
            <div className="nav-icon">📋</div>
            <span>Leave</span>
          </div>

          {leaveOpen && (
            <div className="submenu">
              <NavLink 
                to="/leave/request"
                className={({ isActive }) => isActive ? "submenu-item active-sub" : "submenu-item"}
              >
                📝 Request Leave
              </NavLink>
              <NavLink 
                to="/leave-history"
                className={({ isActive }) => isActive ? "submenu-item active-sub" : "submenu-item"}
              >
                📊 Leave History
              </NavLink>
            </div>
          )}

          {/* Appraisal */}
          <NavLink 
            to="/appraisal"
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">📄</div>
            <span>Appraisal</span>
          </NavLink>

          {/* Hierarchy */}
          <NavLink 
            to="/hierarchy"
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">🗂️</div>
            <span>Hierarchy</span>
          </NavLink>

          {/* Policy */}
          <NavLink 
            to="/policy"
            className={({ isActive }) => (isActive && !feedbackOpen && !location.pathname.startsWith('/feedback')) ? "nav-item active" : "nav-item"}
            onClick={() => setFeedbackOpen(false)}
          >
            <div className="nav-icon">🛡️</div>
            <span>Policy</span>
          </NavLink>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
