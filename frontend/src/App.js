import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout and Auth components
import DashboardLayout from './layouts/DashboardLayout';
import AuthGuard from './components/AuthGuard';

// Login page
import LoginPage from './pages/login/LoginPage';

// Employee pages
import EmployeeDashboard from './pages/employee/src/pages/DashboardPage';
import Insights from './pages/employee/src/pages/Insights';
import Members from './pages/employee/src/pages/Members';
import Appraisal from './pages/employee/src/pages/Appraisal';
import AppraisalForm from './pages/employee/src/pages/AppraisalForm';
import AppraisalView from './pages/employee/src/pages/AppraisalView';
import RequestLeave from './pages/employee/src/pages/RequestLeave';
import TimeOff from './pages/employee/src/pages/TimeOff';
import LeaveHistory from './pages/employee/src/pages/LeaveHistory';
import AttendanceTracker from './pages/employee/src/pages/AttendanceTracker';
import ProfilePage from './pages/employee/src/pages/ProfilePage';
import SendFeedback from './pages/employee/src/pages/SendFeedback';
import ReceiveFeedback from './pages/employee/src/pages/ReceiveFeedback';
import Leave from './pages/employee/src/pages/Leave';
import Hierarchy from './pages/employee/src/pages/Hierarchy';
import Policy from './pages/employee/src/pages/Policy';

// Role-specific dashboards
import HrDashboard from './pages/hr/HrDashboard';
import PmDashboard from './pages/project-manager/PmDashboard';
import CeoDashboard from './pages/ceo/CeoDashboard';
// InternDashboard removed or not available

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Login Route */}
          <Route path="/" element={<LoginPage />} />
          
          {/* Employee Dashboard with Layout */}
          <Route path="/employee/dashboard" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<EmployeeDashboard />} />
            <Route path="insights" element={<Insights />} />
            
            {/* Feedback parent with nested routes */}
            <Route path="feedback">
              <Route path="send" element={<SendFeedback />} />
              <Route path="receive" element={<ReceiveFeedback />} />
            </Route>
            
            <Route path="members" element={<Members />} />
            {/* Leave routes */}
            <Route path="leave" element={<Leave />}>
              <Route path="request" element={<RequestLeave />} />
            </Route>
            <Route path="leave/request" element={<RequestLeave />} />
            <Route path="leave-history" element={<LeaveHistory />} />
            
            {/* Appraisal routes */}
            <Route path="appraisal" element={<Appraisal />} />
            <Route path="appraisal-form" element={<AppraisalForm />} />
            <Route path="appraisal-view" element={<AppraisalView />} />
            
            {/* Other routes */}
            <Route path="hierarchy" element={<Hierarchy />} />
            <Route path="policy" element={<Policy />} />
            <Route path="request-leave" element={<RequestLeave />} />
            <Route path="time-off" element={<TimeOff />} />
            <Route path="attendance-tracker" element={<AttendanceTracker />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          
          {/* Direct employee routes for specific URLs */}
          <Route path="/leave/request" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<RequestLeave />} />
          </Route>
          
          <Route path="/leave-history" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<LeaveHistory />} />
          </Route>
          
          <Route path="/appraisal-form" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<AppraisalForm />} />
          </Route>
          
          <Route path="/appraisal-view" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<AppraisalView />} />
          </Route>
          
          <Route path="/employee/dashboard/hierarchy" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<Hierarchy />} />
          </Route>
          
          <Route path="/employee/dashboard/policy" element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }>
            <Route index element={<Policy />} />
          </Route>
          
          {/* Other Role-specific Dashboard Routes */}
          <Route path="/hr/dashboard" element={<HrDashboard />} />
          <Route path="/project-manager/dashboard" element={<PmDashboard />} />
          <Route path="/ceo/dashboard" element={<CeoDashboard />} />
          {/** Intern dashboard route disabled until component exists **/}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
