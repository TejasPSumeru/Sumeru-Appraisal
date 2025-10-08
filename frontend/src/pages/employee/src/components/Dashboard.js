import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, Outlet, useNavigate } from 'react-router-dom';
import './Dashboard.css';
import SumeruLogo from '../assets/Sumeru_Logo.png';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [leaveOpen, setLeaveOpen] = useState(false);
  const sidebarRef = useRef(null);


  // Keep Leave menu open when you're already inside a leave route
  useEffect(() => {
    if (location.pathname.startsWith('/leave') || location.pathname.startsWith('/leave-history') || location.pathname.startsWith('/time-off')) {
      setLeaveOpen(true);
    } else {
      setLeaveOpen(false);
    }
  }, [location.pathname]);

  // Enhanced smooth scroll to active item
  useEffect(() => {
    const activeItem = document.querySelector('.nav-item.active, .submenu-item.active-sub');
    if (activeItem && sidebarRef.current) {
      // Add a small delay to ensure DOM is updated
      setTimeout(() => {
        activeItem.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        });
      }, 100);
    }
  }, [location.pathname, feedbackOpen, leaveOpen]);

  // Add scroll event listener for better UX
  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const handleScroll = () => {
      // Add visual feedback when scrolling
      sidebar.classList.add('scrolling');
      clearTimeout(sidebar.scrollTimeout);
      sidebar.scrollTimeout = setTimeout(() => {
        sidebar.classList.remove('scrolling');
      }, 150);
    };

    sidebar.addEventListener('scroll', handleScroll);
    return () => {
      sidebar.removeEventListener('scroll', handleScroll);
      if (sidebar.scrollTimeout) {
        clearTimeout(sidebar.scrollTimeout);
      }
    };
  }, []);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar" ref={sidebarRef}>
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
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
          >
            <div className="nav-icon">⊞</div>
            <span>Dashboard</span>
          </NavLink>

          {/* Insights */}
          <NavLink 
            to="/insights"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
          >
            <div className="nav-icon">📈</div>
            <span>Insights</span>
          </NavLink>

          {/* Feedback (direct link) */}
          <NavLink 
            to="/feedback"
            className={({ isActive }) => isActive ? "sidebar-btn active" : "sidebar-btn"}
            onClick={() => setLeaveOpen(false)}
          >
            <span className="sidebar-icon">💬</span>
            <span>Feedback</span>
          </NavLink>



          {/* Members */}
          <NavLink 
            to="/members"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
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
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
          >
            <div className="nav-icon">📄</div>
            <span>Appraisal</span>
          </NavLink>

          {/* Hierarchy */}
          <NavLink 
            to="/hierarchy"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
          >
            <div className="nav-icon">🗂️</div>
            <span>Hierarchy</span>
          </NavLink>

          {/* Policy */}
          <NavLink 
            to="/policy"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
            onClick={() => setLeaveOpen(false)}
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
