import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import DashboardPage from './pages/DashboardPage';
import Insights from './pages/Insights';
import Members from './pages/Members';
import Appraisal from './pages/Appraisal';
import AppraisalForm from './pages/AppraisalForm.jsx';
import AppraisalView from './pages/AppraisalView';
import Policy from './pages/Policy';
import Hierarchy from './pages/Hierarchy';
import Holidays from './pages/Holidays';
import Leave from './pages/Leave';
import RequestLeave from './pages/RequestLeave';
import TimeOff from './pages/TimeOff';
import LeaveHistory from './pages/LeaveHistory';
import AttendanceTracker from './pages/AttendanceTracker';
import ProfilePage from './pages/ProfilePage';

// add your feedback subpages
import SendFeedback from './pages/SendFeedback';
import ReceiveFeedback from './pages/ReceiveFeedback';
import FeedbackDashboard from './pages/FeedbackDashboard';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />}>
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="insights" element={<Insights />} />
            
            {/* Feedback routes */}
            <Route path="feedback" element={<FeedbackDashboard />} />
            <Route path="feedback/send" element={<SendFeedback />} />
            <Route path="feedback/receive" element={<ReceiveFeedback />} />
            
            {/* Direct feedback routes for easier navigation */}
            <Route path="send-feedback" element={<SendFeedback />} />
            <Route path="receive-feedback" element={<ReceiveFeedback />} />
            
            <Route path="members" element={<Members />} />
            <Route path="appraisal" element={<Appraisal />} />
            <Route path="appraisal-form" element={<AppraisalForm />} />
            <Route path="appraisal-view" element={<AppraisalView />} />
            <Route path="hierarchy" element={<Hierarchy />} />
            <Route path="policy" element={<Policy />} />
            <Route path="holidays" element={<Holidays />} />
            
            {/* Leave parent with nested routes */}
            <Route path="leave" element={<Leave />}>
              <Route path="request" element={<RequestLeave />} />
            </Route>
            <Route path="time-off" element={<TimeOff />} />
            <Route path="leave-history" element={<LeaveHistory />} />
            <Route path="attendance-tracker" element={<AttendanceTracker />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          
        </Routes>
      </Router>
    </div>
  );
}

export default App;
