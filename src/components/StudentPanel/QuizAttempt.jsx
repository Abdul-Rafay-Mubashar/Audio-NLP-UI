import React, { useState, useEffect } from 'react';
import './QuizAttempt.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Header from '../Homes/Header/Header';



const QuizAttempt = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [body, setBody] = useState(false);
  const [isTeacher, setisTeacher] = useState(false);
  

  const navigate = useNavigate();

  const getUserStatus = async() => {
    try {
    const token = localStorage.getItem('authToken');
     const response = await axios.get('/api/teacher/getteacherbyJWT', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
        
      })
      const user = response.data
      console.log(user)
      if (user.is_admin){ // to true
        navigate('/homes')
        return
      }
      else{
        setisTeacher(false)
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
  getCourseQuizes()
  }


  const getCourseQuizes = async () => {
    try {
          const token = localStorage.getItem('authToken');
    const courseId = localStorage.getItem('courseId');


    const response = await axios.post('/api/quiz/get-course-quizes-pending',
      { course_id: courseId },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },

      })
    console.log(response)

    setReports(response.data);
    setLoading(false);
    setBody(true)
  
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          navigate('/authentication')


        }
        else if (error.response.status === 404) {
          navigate('/authentication')


        }
        else if (error.response.status === 500) {
          navigate('/authentication')

        }
      }
      else if (error.request) {
        navigate('/authentication')

      }
      else {
        navigate('/authentication')

      }
    }
  }
  const getUpdateQuiz = async (courseID) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('authToken');

      const response = await axios.post('/api/quiz/get-quiz-exam',
        { id: courseID },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },

        })
      console.log(response.data.mcqs)
      setLoading(true)
      console.log('saving data')
      navigate('/quiz', { state: { initialQuizDatas: response.data.mcqs} })

    } catch (error) {
      if (error.response) {
        console.log(error.response)
        if (error.response.status === 401) { 
          navigate('/authentication')


        }
        else if (error.response.status === 404) {
          navigate('/student-home')


        }
        else if (error.response.status === 500) {
          navigate('/authentication')

        }
      }
      else if (error.request) {
        console.log(error.request)

        navigate('/authentication')

      }
      else {
        navigate('/authentication')

      }

    }


  }



  useEffect(() => {
    getUserStatus()


  }, []);

  if (!body) return null
  if (loading) return <Loading />;

  return (
    <>
    {loading == true ? <Loading></Loading> : null}
    <Header props={{teacher:isTeacher}}></Header>

      <div className="quiz-report-container">
        {reports.length!==0?<h1>Quiz</h1>:<h1>No Pending Quiz</h1>}
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <h2>Course: {report.course_id}</h2>
              </div>
              <div className="report-details">
                <p><strong>Date:</strong> {report.date}</p>
                <p><strong>Time:</strong> {report.time}</p>
                <p><strong>Total Marks:</strong> {report.total_marks}</p>
                <p><strong>Duration:</strong> {report.total_marks + 2} mins</p>
                <p><strong>Status:</strong> <span className={`status ${report.status.toLowerCase()}`}>{report.status}</span></p>
              </div>
              <div className="report-actions">
                  <button className="edit-btn" onClick={() => getUpdateQuiz(report.id)}>Attempt Quiz</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default QuizAttempt;