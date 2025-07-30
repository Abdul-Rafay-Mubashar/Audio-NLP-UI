import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showQuizPopup, setShowQuizPopup] = useState(false);
  const [mcqCount, setMcqCount] = useState(5);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedGrids, setSelectedGrids] = useState([]);
  const [notes, setNotes] = useState([]);

  const location = useLocation()

const getNotes = async(courseId)=>{
    const token = localStorage.getItem('authToken');
    const response = await axios.post('/api/notes/getcoursenotes', 
       { course_id: courseId }, 
       {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
      setNotes(response.data)
}

  useEffect(()=>{
    const { courseId} = location.state || {}
    console.log("this is courseid in dashboard: ",courseId)
    getNotes(courseId)

  },[])

  const courses = [
    { id: 1, name: 'Course 1' },
    { id: 2, name: 'Course 2' },
    { id: 3, name: 'Course 3' },
    { id: 4, name: 'Course 4' },
    { id: 5, name: 'Course 5' },
    { id: 6, name: 'Course 6' },
    { id: 7, name: 'Course 7' },
    { id: 8, name: 'Course 8' },
    { id: 9, name: 'Course 9' },
    { id: 10, name: 'Course 10' },
    { id: 11, name: 'Course 11' },
    { id: 12, name: 'Course 12' }
  ];

  const teacherPanelItems = [
    'Quiz Generation',
    'Record Lecture',
    'Sections'
  ];

  const handleCourseClick = (courseId) => {
    if (selectionMode) {
      setSelectedGrids(prev => 
        prev.includes(courseId) 
          ? prev.filter(id => id !== courseId)
          : [...prev, courseId]
      );
    } else {
      setSelectedCourse(courseId);
    }
  };

  const handleCreateQuiz = () => {
    if (selectedGrids.length > 0) {
      setShowQuizPopup(true);
    }
  };

  const handleQuizSubmit = async() => {
    const token = localStorage.getItem('authToken');
    
    console.log(selectedGrids)
      const response = await axios.post('/api/quiz/genrates', 
       { path_id: selectedGrids, tol_no: mcqCount }, 
       {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
    alert(`Quiz will be created with ${mcqCount} MCQs for selected courses: ${selectedGrids.join(', ')}`);
    setShowQuizPopup(false);
    setSelectionMode(false);
    setSelectedGrids([]);
  };

  return (
    <div className="dashboard">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">Logo</div>
        <div className="nav-links">
          <button 
            className={activeTab === 'Home' ? 'active' : ''} 
            onClick={() => setActiveTab('Home')}
          >
            Home
          </button>
          <div className="dropdown">
            <button 
              className={activeTab === 'Teacher Pannel' ? 'active' : ''}
              onClick={() => {
                setActiveTab('Teacher Pannel');
                setShowTeacherPanel(!showTeacherPanel);
              }}
            >
              Teacher Pannel
            </button>
            {showTeacherPanel && (
              <div className="dropdown-content">
                {teacherPanelItems.map((item, index) => (
                  <button key={index} className="dropdown-item">
                    • {item}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button 
            className={activeTab === 'Records' ? 'active' : ''} 
            onClick={() => setActiveTab('Records')}
          >
            Records
          </button>
          <button 
            className={activeTab === 'About Us' ? 'active' : ''} 
            onClick={() => setActiveTab('About Us')}
          >
            About Us
          </button>
        </div>
        <button className="login-btn">Login/SignUp</button>
      </nav>

      {/* Main Content */}
      <main className="content">
        <div className="content-header">
          <h2 className="section-title">Notes</h2>
          {selectedCourse && !selectionMode && (
            <button 
              className="select-btn"
              onClick={() => setSelectionMode(true)}
            >
              Select Notes
            </button>
          )}
          {selectionMode && (
            <div className="selection-actions">
              <button 
                className="cancel-btn"
                onClick={() => {
                  setSelectionMode(false);
                  setSelectedGrids([]);
                }}
              >
                Cancel
              </button>
              <button 
                className="create-quiz-btn"
                onClick={handleCreateQuiz}
                disabled={selectedGrids.length === 0}
              >
                Create Quiz ({selectedGrids.length} selected)
              </button>
            </div>
          )}
        </div>

        <div className="course-grid">
          {notes.map(note => (
            <div 
              key={note.id} 
              className={`course-card 
                ${selectedCourse === note.id ? 'selected' : ''}
                ${selectedGrids.includes(note.id) ? 'grid-selected' : ''}
              `}
              onClick={() => handleCourseClick(note.id)}
            >
              <div className="course-label">{note.course_id}</div>
              <div className="course-number">{note.lecture_no}</div>
              {selectionMode && (
                <div className="selection-checkbox">
                  {selectedGrids.includes(note.id) ? '✓' : ''}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Quiz Creation Popup */}
      {showQuizPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup">
            <h3>Create Quiz</h3>
            <div className="popup-content">
              <label>
                Number of MCQs:
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={mcqCount}
                  onChange={(e) => setMcqCount(Math.max(1, Math.min(20, e.target.value)))}
                />
              </label>
              <div className="selected-courses">
                Selected Courses: {selectedGrids.join(', ')}
              </div>
            </div>
            <div className="popup-actions">
              <button 
                className="cancel-btn"
                onClick={() => setShowQuizPopup(false)}
              >
                Cancel
              </button>
              <button 
                className="submit-btn"
                onClick={handleQuizSubmit}
              >
                Create Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;