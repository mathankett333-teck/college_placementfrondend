import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import CompanyDashboard from './pages/CompanyDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ApplicationPage from './pages/ApplicationPage.jsx';
import JobPage from './pages/JobPage.jsx';
import InterviewPage from './pages/InterviewPage.jsx';
import PlacementDrivePage from './pages/PlacementDrivePage.jsx';
import AcademicRecordPage from './pages/AcademicRecordPage.jsx';
import { Component } from 'react';
function App() {
  const { user } = useAuth();
  class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}

  return (
    // In App.jsx, wrap Routes
<ErrorBoundary>
   <Routes>
      <Route path="/login" element={user ? <Navigate to={`/${user.role}-dashboard`} /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to={`/${user.role}-dashboard`} /> : <Register />} />
      <Route path="/student-dashboard" element={user?.role === 'student' ? <StudentDashboard /> : <Navigate to="/login" />} />
      <Route path="/company-dashboard" element={user?.role === 'company' ? <CompanyDashboard /> : <Navigate to="/login" />} />
      <Route path="/admin-dashboard" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
      <Route path="/applications" element={user ? <ApplicationPage /> : <Navigate to="/login" />} />
      <Route path="/jobs" element={user ? <JobPage /> : <Navigate to="/login" />} />
      <Route path="/interviews" element={user ? <InterviewPage /> : <Navigate to="/login" />} />
      <Route path="/placement-drives" element={user ? <PlacementDrivePage /> : <Navigate to="/login" />} />
      <Route path="/academic-records" element={user ? <AcademicRecordPage /> : <Navigate to="/login" />} />
      <Route path="/" element={<Navigate to="/register" />} />
    </Routes>

</ErrorBoundary>
   
  );
}

export default App;