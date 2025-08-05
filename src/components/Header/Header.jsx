import React, { useState } from 'react';
import { FaSearch, FaChevronDown } from 'react-icons/fa';
import { MdOutlineAccountCircle } from "react-icons/md";
import './Header.css';

const Header = ({ onAboutUsClick }) => {
  const [isMenuOpen] = useState(false);
  const [isTeacherDropdownOpen, setIsTeacherDropdownOpen] = useState(false);

  const toggleTeacherDropdown = () => {
    setIsTeacherDropdownOpen(!isTeacherDropdownOpen);
  };

  return (
    <header className="header">
      <div className="logo">Logo</div>
      
      <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home">Home</a>
        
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
        </div>
         */}
        <a href="#records">Records</a>
        <a href="#records">Courses</a>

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
        <a href='#Login'>
          <MdOutlineAccountCircle />  
        </a>
      </div>
    </header>
  );
};

export default Header;