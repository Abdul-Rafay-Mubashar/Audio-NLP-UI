import React, { useState, useEffect } from 'react';
import './QuizReport.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import { useLocation } from 'react-router-dom';
import Header from '../Homes/Header/Header';



const ViewStudetReport = () => {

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
      getQuizOfAllStudents()

  }


  const getQuizOfAllStudents = async () => {
    try {
        const token = localStorage.getItem('authToken');
        const quizId = localStorage.getItem('quizId');
        // localStorage.removeItem('quizId')
        console.log(quizId)
        const response = await axios.post('/api/quiz/get-quiz-all',
          { quiz_id: quizId },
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
      {reports.length !==0? <h1>Quiz</h1>:<h1>No Student Registered For Course</h1>}
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <h2>Course: {report.course_id}</h2>
              </div>
              <div className="report-details">
                <p><strong>Name:</strong> {report.user_name}</p>
                <p><strong>Obtained Marks:</strong> {report.obtained_marks}</p>
                <p><strong>Total Marks:</strong> {report.total_marks}</p>
                <p><strong>Duration:</strong> {report.total_marks + 2} mins</p>
                <p><strong>Status:</strong> <span>COMPLETE</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ViewStudetReport;