import React, { useState, useEffect } from 'react';
import './QuizReport.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import { useLocation } from 'react-router-dom';
import Header from '../Homes/Header/Header';



const ViewStudentCourseReport = () => {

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
      if (user.is_admin){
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
      getQuizsOfCompleteCourse()

  }


  const getQuizsOfCompleteCourse = async () => {
    setLoading(true)
    try {
        const token = localStorage.getItem('authToken');
        const courseId = localStorage.getItem('courseId');
        // localStorage.removeItem('quizId')
        const response = await axios.post('/api/quiz/get-quiz-all-course',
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
      {reports.length !==0? <h1>Quizes</h1>:<h1>This Course donot attempt any quiz yet </h1>}
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <h2>Course: {report.course_id}</h2>
              </div>
              <div className="report-details">
                <p><strong>Date:</strong> {report.quiz_date}</p>
                <p><strong>Time:</strong> {report.quiz_time}</p>

                <p><strong>Obtained Marks:</strong> {report.obtained_marks}</p>
                <p><strong>Total Marks:</strong> {report.total_marks}</p>
                <p><strong>Duration:</strong> {report.total_marks + 2} mins</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ViewStudentCourseReport;