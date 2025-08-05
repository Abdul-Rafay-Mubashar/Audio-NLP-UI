import React, { useState } from 'react';
import { FaSearch, FaChevronDown } from 'react-icons/fa';
import { MdOutlineAccountCircle } from "react-icons/md";
import './Header.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



const Header = ({ onAboutUsClick, props }) => {
  const navigate = useNavigate();
  
  const [isMenuOpen] = useState(false);
  const [isTeacherDropdownOpen, setIsTeacherDropdownOpen] = useState(false);

  const logout = () =>{
    localStorage.setItem('authToken', "nothing")
    navigate('/teacherauth')
  }

  const toggleTeacherDropdown = () => {
    setIsTeacherDropdownOpen(!isTeacherDropdownOpen);
  };

  return (
    <header className="header">
      <div className="logo">Logo</div>
      
      <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <Link to="/homes"> Home</Link>
        <Link to="/courses"> Courses</Link>
        {props.teacher === true?<Link to="/recordlecture"> Record Lecture</Link>:null}
        
        {/* <div className="dropdown">
          <div className="dropdown-header" onClick={toggleTeacherDropdown}>
            <a href="#teacher" className="dropdown-toggle">Teacher Panel</a>
            <FaChevronDown className={`dropdown-arrow ${isTeacherDropdownOpen ? 'open' : ''}`} />
          </div>
          <div className={`dropdown-menu ${isTeacherDropdownOpen ? 'open' : ''}`}>
            <a href="#courses">Courses</a>
            <a href="#record-lectures">Record Lectures</a>
            <a href="#quiz-generation">Quiz Generation</a>
          </div>
        </div> */}
        


        <a href="#about" onClick={(e) => {
          e.preventDefault();
          onAboutUsClick();
        }}>About Us</a>
        
        <div className="search-container">
          <input type="text" placeholder="Search" />
          <FaSearch className="search-icon" />
        </div>
      </div>
      <div className="user-icon">

        <a href='#Login' onClick={logout}>
          <MdOutlineAccountCircle />  
        </a>
      </div>
    </header>
  );
};

export default Header;