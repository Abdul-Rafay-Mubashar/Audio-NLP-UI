import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Homepage/Navbar';
import HeroSection from './components/Homepage/HeroSection';
import StateSection from './components/Homepage/StateSection';
import FeaturesSection from './components/Homepage/FeaturesSection';
import FeedbackSection from './components/Homepage/FeedbackSection';
import Footer from './components/Homepage/Footer';
import AuthContainer from './components/Auth/AuthContainer';
import Login from './components/AuthTeacher/Login';
import Navbars from './components/AuthTeacher/dummynavbar.jsx';

import Recording from './components/TeacherPannel/Recording.jsx';
import Panel1 from './components/TeacherPannel/Panel1.jsx';
import Course from './components/TeacherPannel/Course.jsx'
import Dashboard from './components/TeacherPannel/Dashboard.jsx';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Authentication routes */}
          <Route 
            path="/Authentication/*" 
            element={
              !isAuthenticated ? (
                <AuthContainer setIsAuthenticated={setIsAuthenticated} />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          {/* Main application routes - protected */}
          <Route 
            path="/*" 
            element={
              isAuthenticated ? (
                <>
                  <Navbar setIsAuthenticated={setIsAuthenticated} />
                  <HeroSection />
                  <StateSection />
                  <FeaturesSection />
                  <FeedbackSection />
                  <Footer />
                </>
              ) : (
                <Navigate to="/Authentication" replace />
              )
            } 
          />
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to={isAuthenticated ? "/" : "/Authentication"} replace />} />
                {/* Protected Teacher Dashboard */}
          <Route path="/teacherauth" element={<Login />} />
          <Route path="/homes" element={<Navbars />} />

          <Route path="/recordlecture" element={<Panel1 />} />
          <Route path="/recordpage" element={<Recording />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/dashboard" element={<Dashboard />} />


        </Routes>
        
      </div>
    </Router>
  );
}

export default App;