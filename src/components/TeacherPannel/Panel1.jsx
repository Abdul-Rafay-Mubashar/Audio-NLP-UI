import { useState, useEffect } from 'react';
import { FaSearch, FaChevronDown } from 'react-icons/fa';
import './Panel1.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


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


  const [selectedSection, setSelectedSection] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState([]);
  const navigate = useNavigate();

  const getCourses = async () => {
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
    }

  }
  const getSelectedCourseSection = async (name) => {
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
    if( response.status == 200){
      console.log(response)
      setSection(response.data)
      setSectionStatus(true)
    }
    }
    const getLectureInfo = async (CourseName, CourseSection) => {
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
        localStorage.setItem("CourseId", response.data.course_id);
        localStorage.setItem("lectureNo", response.data.last_lec_no);
        localStorage.setItem("Course", selectedCourse);
        localStorage.setItem("Section", selectedSection);

        navigate("/recordpage")

      }
    }

    useEffect(() => {
      getCourses()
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
      <div className="panel1-container">

        <h2>Lecture Setup</h2>
        {courseStatus === true? <div className="form-group">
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
        </div>:null}

        {sectionStatus === true? <div className="form-group">
          <label htmlFor="section-select">Select Section:</label>
          <select
            id="section-select"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="section-select"
            required
          >
            <option value="">-- Select a section --</option>
            {sectionStatus &&  section.map((section) => (
              <option key={section.id} value={section.course_id}>
                {section.course_id}
              </option>
            ))}
          </select>
        </div>:null}

        <div className="form-actions">
          <button
            // onClick={getLectureInfo(selectedCourse, selectedSection)}
            className="ok-button"
            onClick={() => getLectureInfo(selectedCourse, selectedSection)}
          >
            OK
          </button>
          <button
            onClick={handleOkClick}
            className="ok-button"
          >
            back
          </button>
        </div>
      </div>
    );
  };

  export default Panel1;