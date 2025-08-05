import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import Loading from '../Loading/Loading';
import Header from '../Homes/Header/Header'

import axios from 'axios';

import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(true);
  const [showQuizPopup, setShowQuizPopup] = useState(false);
  const [mcqCount, setMcqCount] = useState(5);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedGrids, setSelectedGrids] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState(false);
  const [courseIdQuiz, setCourseIdQuiz] = useState(false);
  const [isTeacher, setisTeacher] = useState(false);




    const navigate = useNavigate();


  const location = useLocation()

  const getUserStatus = async(courseId) => {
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
  getNotes(courseId)
  }


const getNotes = async(courseId)=>{
    setLoading(true)
    try {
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

  const navigate_to_quizes=()=>{
    setLoading(true)
    navigate('/viewquizes')
    setLoading(false)
    localStorage.setItem('editmade','A')
  }

  const navigate_to_attempt=()=>{
    setLoading(true)
    navigate('/quiz-attempt')
    setLoading(false)
  }
  const navigate_to_course_report=()=>{
    setLoading(true)
    navigate('/student-course-report')
    setLoading(false)
  }

  useEffect(()=>{
    const { courseId} = location.state || {}
    console.log("this is courseid in dashboard: ",courseId)
    localStorage.setItem('courseId', courseId);
    setCourseIdQuiz(courseId)
    getUserStatus(courseId)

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
      navigate('/edit-notes', { state: { notesId: courseId } });

    }
  };

  const handleCreateQuiz = () => {
    if (selectedGrids.length > 0) {
      setShowQuizPopup(true);
    }
  };

  const handleQuizSubmit = async() => {
    setShowQuizPopup(false);
    setSelectionMode(false);
    setLoading(true)

    try {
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
      setLoading(false)
    setShowQuizPopup(false);
    setSelectionMode(false);
    setSelectedGrids([]);
    localStorage.setItem('editmade','B')

    navigate('/editquiz', { state: { initialQuizData: response.data.formated_quiz} })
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
  };


  return (
    <>
    {!body?(null):(
    <>
    <Header props={{teacher:isTeacher}}></Header>
    {loading == true? <Loading></Loading>:null}

    {courses.length !== 0?<div className="dashboard">
      {/* Navigation Bar */}

      {/* Main Content */}
      <main className="content">
        <div className="content-header">
          {(courses.length!==0 && loading === false)? <h2 className="section-title">Notes</h2>:<h2>You have no notes for this course</h2>}
          {selectedCourse && !selectionMode && (
          <>
              {isTeacher === true ? (
                <>
                  <button 
                    className="select-btn"
                    onClick={() => setSelectionMode(true)}
                  >
                    Select Notes
                  </button>
                  <button 
                    className="select-btn"
                    onClick={() => navigate_to_quizes()}
                  >
                    Quizes
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="select-btn"
                    onClick={() => navigate_to_attempt()}
                  >
                    Attempt Quiz
                  </button>
                  <button 
                    className="select-btn"
                    onClick={() => navigate_to_course_report()}
                  >
                    Course Report
                  </button>
                </>
              )}

            </>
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
              <div className="course-label">Lecture #</div>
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
                onClick={handleQuizSubmit} //comment for testing purpose
                // onClick={getUpdateQuiz}
              >
                Create Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>:<h1>No Notes For Course</h1>}
    </>)}</>
  );
};

export default Dashboard;