import React, { useState, useEffect } from 'react';
import { FiMail, FiEye, FiEyeOff } from 'react-icons/fi';
import './Login.css';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';
import Sucess from '../Loading/SucessAlerts';
import { Link } from 'react-router-dom';



import axios from 'axios';


const Navbars = ({ onSwitch, onLoginSuccess }) => {  // Added onLoginSuccess prop


  return (
    <>
    <nav className="navbar">
      <div className="logo">Logo</div>
      <div className="nav-links">
            <Link to="/courses"> courses</Link>
            <Link to="/recordlecture"> record lecture</Link>
        <div className="search-container">
          <input type="text" placeholder="Search" />
        </div>
      </div>
    </nav>

    </>
  );
};

export default Navbars;