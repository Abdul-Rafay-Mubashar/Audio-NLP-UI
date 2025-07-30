import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import axios from 'axios';


const Course = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showQuizPopup, setShowQuizPopup] = useState(false);
  const [mcqCount, setMcqCount] = useState(5);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedGrids, setSelectedGrids] = useState([]);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate()



  const getCourses = async() =>{
    const token = localStorage.getItem('authToken');
    const response = await axios.get('/api/courses/getcoursesbyuser', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
      setCourses(response.data)
  }

  useEffect(()=>{
    getCourses()
  },[])



  const teacherPanelItems = [
    'Quiz Generation',
    'Record Lecture',
    'Sections'
  ];

  const handleCourseClick = (courseId) => {
    console.log("courseId: ",courseId)
      navigate('/dashboard', {
      state: {
        courseId: courseId,
      }
    })
  };

  const handleCreateQuiz = () => {
    if (selectedGrids.length > 0) {
      setShowQuizPopup(true);
    }
  };

  const handleQuizSubmit = () => {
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
          <h2 className="section-title">Courses</h2>
          {selectedCourse && !selectionMode && (
            <button 
              className="select-btn"
              onClick={() => setSelectionMode(true)}
            >
              Select Courses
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
          {courses.map(course => (
            <div 
              key={course.id} 
              className={`course-card 
                ${selectedCourse === course.id ? 'selected' : ''}
                ${selectedGrids.includes(course.id) ? 'grid-selected' : ''}
              `}
              onClick={() => handleCourseClick(course.id)}
            >
              <div className="course-label">{course.name}</div>
              <div className="course-number">{course.section}</div>
              {selectionMode && (
                <div className="selection-checkbox">
                  {selectedGrids.includes(course.id) ? '✓' : ''}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

    </div>
  );
};

export default Course;