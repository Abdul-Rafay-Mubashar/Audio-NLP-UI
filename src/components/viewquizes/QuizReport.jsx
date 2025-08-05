import React, { useState, useEffect } from 'react';
import './QuizReport.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Header from '../Homes/Header/Header';



const QuizReport = () => {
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
      if (!user.is_admin){
        navigate('/homes')
        return
      }
      else{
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
    getCourseQuizes()

  }

  const getCourseQuizes = async () => {
    try {
          const token = localStorage.getItem('authToken');
    const courseId = localStorage.getItem('courseId');


    const response = await axios.post('/api/quiz/get-course-quizes',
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
  }
  const getUpdateQuiz = async (courseID) => {
    setLoading(true)
    // try {
      const token = localStorage.getItem('authToken');

      const response = await axios.post('/api/quiz/get-quiz',
        { id: courseID },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },

        })
      console.log(response)
      setLoading(true)
      console.log('saving data')
      if (response.status === 200){
      localStorage.setItem("editmade",'A')
      localStorage.setItem("date",response.data.quiz_info.date )
      localStorage.setItem("time",response.data.quiz_info.time )
      }
      navigate('/editquiz', { state: { initialQuizData: response.data.mcqs } })
    // } catch (error) {
    //   if (error.response) {
    //     console.log(error.response)
    //     if (error.response.status === 401) { 
    //       navigate('/teacherauth')


    //     }
    //     else if (error.response.status === 404) {
    //       navigate('/teacherauth')


    //     }
    //     else if (error.response.status === 500) {
    //       navigate('/teacherauth')

    //     }
    //   }
    //   else if (error.request) {
    //     console.log(error.request)

    //     navigate('/teacherauth')

    //   }
    //   else {
    //     navigate('/teacherauth')

    //   }

    // }


  }

  const navigate_to_quizes=(quizId)=>{
    setLoading(true)
    localStorage.setItem('quizId',quizId)
navigate('/quiz-report', );
    setLoading(false)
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
        {reports.length !==0? <h1>Quizes</h1>:<h1>No Quiz Available</h1>}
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
                {report.status === 'COMPLETE' ? (
                  <button className="view-report-btn" onClick={() => navigate_to_quizes(report.id)}>View Report</button>
                ) : report.status === 'PENDING' ? (
                  <button className="edit-btn" onClick={() => getUpdateQuiz(report.id)}>Edit Quiz</button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default QuizReport;