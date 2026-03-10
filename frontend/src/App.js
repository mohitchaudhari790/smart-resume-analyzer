import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import { ThemeProvider } from './context/ThemeContext';
import Loader from './components/Loader';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadResume from './pages/UploadResume';
import JobListings from './pages/JobListings';
import MatchResults from './pages/MatchResults';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ResumeScore from './pages/ResumeScore';
import SkillGap from './pages/SkillGap';
import JobBookmarks from './pages/JobBookmarks';
import ApplicationTracker from './pages/ApplicationTracker';
import SearchFilters from './pages/SearchFilters';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <ThemeProvider>
      <RoleProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload-resume" element={<UploadResume />} />
            <Route path="/jobs" element={<JobListings />} />
            <Route path="/matches" element={<MatchResults />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/resume-score" element={<ResumeScore />} />
            <Route path="/skill-gap" element={<SkillGap />} />
            <Route path="/bookmarks" element={<JobBookmarks />} />
            <Route path="/tracker" element={<ApplicationTracker />} />
            <Route path="/search" element={<SearchFilters />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </Router>
      </RoleProvider>
    </ThemeProvider>
  );
}

export default App;
