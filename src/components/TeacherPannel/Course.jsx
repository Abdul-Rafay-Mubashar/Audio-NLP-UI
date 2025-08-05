import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Header from '../Homes/Header/Header'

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
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState(false);
    const [isTeacher, setisTeacher] = useState(false);
  

  const navigate = useNavigate()

  const getUserStatus = async() => {
    try {
    const token = localStorage.getItem('authToken');
     const response = await axios.get('/api/teacher/getteacherbyJWT', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
        
      })
      const user = response.data
      if (user.is_admin){
          setisTeacher(true)
      }
      console.log("Teacher is active")
      setBody(true)
    } catch (error) {
             if (error.response) {
        if (error.response.status === 401) {
          
          navigate('/teacherauth')
        }
      navigate('/teacherauth')

    }

  }
  getCourses()
  }

  const getCourses = async() =>{
    setLoading(true)
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('/api/courses/getcoursesbyuser', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
      setCourses(response.data)
      setLoading(false)
      setBody(true)
    } catch (error) {
              if (error.response) {
        if (error.response.status === 401) {
          navigate('/teacherauth')


        }
        else if (error.response.status === 404) {
          navigate('/teacherauth')


        }
        else if (error.response.status === 500) {
          navigate('/teacherauth')

        }
      }
      else if (error.request) {
          navigate('/teacherauth')

      }
      else {
          navigate('/teacherauth')

      }
    }
    setLoading(false)
  }




  useEffect(()=>{
    getUserStatus()
  },[])



  const teacherPanelItems = [
    'Quiz Generation',
    'Record Lecture',
    'Sections'
  ];

  const handleCourseClick = (courseId) => {
    setLoading(true)
    console.log("courseId: ",courseId)
      navigate('/dashboard', {
      state: {
        courseId: courseId,
      }
    })
    setLoading(false)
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
    <>
    {!body?(null):(
    <>
    <Header props={{teacher:isTeacher}}></Header>
    {loading == true? <Loading></Loading>:null}

    <div className="dashboard">
      {/* Navigation Bar */}

      {/* Main Content */}
      <main className="content">
        <div className="content-header">
          {(courses.length!==0 && loading === false)? <h2 className="section-title">Courses</h2>:<h2>You have no course registered</h2>}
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
    </>)}</>
  );
};

export default Course;