import { useState, useEffect } from 'react';
import { FaSearch, FaChevronDown } from 'react-icons/fa';
import './Panel1.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';
import Header from '../Homes/Header/Header'


const Panel1 = ({ onComplete }) => {

  const [isMenuOpen] = useState(false);
  const [isTeacherDropdownOpen, setIsTeacherDropdownOpen] = useState(false);

  const toggleTeacherDropdown = () => {
    setIsTeacherDropdownOpen(!isTeacherDropdownOpen);
  };
  const [courses, setCourses] = useState([]);
  const [section, setSection] = useState([]);
  const [sectionStatus, setSectionStatus] = useState(false);
  const [courseStatus, setCourseStatus] = useState(false);
  const [body, setBody] = useState(false);


  const [selectedSection, setSelectedSection] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [sucess, setSucess] = useState(false);
  const [msg, setMsg] = useState(undefined);
  const [type, setType] = useState(undefined);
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
      if (!user.is_admin){
        navigate('/homes')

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
  getCourses()
  }

  const getCourses = async () => {
    setLoading(false)
    try {
        const token = localStorage.getItem('authToken');
      const response = await axios.get('/api/courses/getusercourses', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    })
    if (response.status === 200) {
      setCourses(response.data)
      setCourseStatus(true)
      setBody(true)
    }
    } catch (error) {
      
          if (error.response) {
        if (error.response.status === 401) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
          navigate('/teacherauth')

        }
        else if (error.response.status === 404) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)

        }
        else if (error.response.status === 500) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
        }
      }
      else if (error.request) {
        setMsg("Network Error")
        setType('Alert')
        setError(true)
      }
      else {
        setMsg("An unexpected error occurred")
        setType('Alert')
        setError(true)
      }
    }

    setLoading(false)


  }
  const getSelectedCourseSection = async (name) => {
    setLoading(true)
    try {
    const token = localStorage.getItem('authToken');
    const response = await axios.get('/api/courses/getusercoursessections', {
      params: {
        name: name
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    })
    if (response.status == 200) {
      console.log(response)
      setSection(response.data)
      setSectionStatus(true)
      setLoading(false)
    }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
          navigate('/teacherauth')

        }
        else if (error.response.status === 404) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)

        }
        else if (error.response.status === 500) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
        }
      }
      else if (error.request) {
        setMsg("Network Error")
        setType('Alert')
        setError(true)
      }
      else {
        setMsg("An unexpected error occurred")
        setType('Alert')
        setError(true)
      }
    }

    setLoading(false)
  }
  const getLectureInfo = async (CourseName, CourseSection) => {
    setLoading(true)
    try {
          const token = localStorage.getItem('authToken');
    const response = await axios.get('/api/recorder/newlecinfo', {
      params: {
        course_name: CourseName,
        course_sec: CourseSection
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    })
    if (response.status === 200) {
      console.log(response)
      localStorage.setItem("courseId", response.data.course_id);
      localStorage.setItem("lectureNo", response.data.last_lec_no);
      localStorage.setItem("Course", selectedCourse);
      localStorage.setItem("Section", selectedSection);
      setLoading(false)

      navigate("/recordpage")
    }

    } catch (error) {
            if (error.response) {
        if (error.response.status === 401) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
          navigate('/teacherauth')

        }
        else if (error.response.status === 404) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)

        }
        else if (error.response.status === 500) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)
        }
      }
      else if (error.request) {
        setMsg("Network Error")
        setType('Alert')
        setError(true)
      }
      else {
        setMsg("An unexpected error occurred")
        setType('Alert')
        setError(true)
      }
    }
    setLoading(true)
  }

  useEffect(() => {
    setLoading(true)
    getUserStatus()
    setLoading(false)
  }, [])
  const sections = [
    'Section A',
    'Section B',
    'Section C',
    'Section D',
    'Section E',
    'Section F'
  ];

  const handleOkClick = () => {
    if (!selectedSection) {
      alert('Please select both date and a section');
      return;
    }

  };

  return (
    <>
    {!body ?(null):(
    <>
    <Header props={{teacher:isTeacher}}></Header>

      {loading == true? <Loading></Loading>:null}
      <div className="panel1-container">

        <h2>Lecture Setup</h2>
        {error==true ? <Danger Type={type} Msg={msg} ></Danger> : null}

        {courseStatus === true ? <div className="form-group">
          <label htmlFor="section-select">Select Course:</label>
          <select
            id="section-select"
            value={selectedCourse}
            onChange={(e) => {
              const selected = e.target.value;
              setSelectedCourse(selected);
              getSelectedCourseSection(selected);
            }}
            className="section-select"
            required
          >
            <option value="">-- Select a course --</option>
            {courses.map((course) => (
              <option key={course.id} value={course.course_id}>
                {course.course_id}
              </option>
            ))}
          </select>
        </div> : null}

        {sectionStatus === true ? <div className="form-group">
          <label htmlFor="section-select">Select Section:</label>
          <select
            id="section-select"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="section-select"
            required
          >
            <option value="">-- Select a section --</option>
            {sectionStatus && section.map((section) => (
              <option key={section.id} value={section.course_id}>
                {section.course_id}
              </option>
            ))}
          </select>
        </div> : null}

        <div className="form-actions">
          <button
            // onClick={getLectureInfo(selectedCourse, selectedSection)}
            className="ok-button"
            onClick={() => getLectureInfo(selectedCourse, selectedSection)}
          >
            OK
          </button>

        </div>
      </div>
    </>)}</>
  );
};

export default Panel1;