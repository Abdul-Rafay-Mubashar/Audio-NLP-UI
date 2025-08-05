// src/App.js
import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from './Header/Header';
import Hero from './Hero/Hero';
import Stats from './Stats/Stats';
import Features from './Features/Features';
import Feedback from './Feedback/Feedback';
import Footer from './Footer/Footer';
import './Home.css';
import axios from 'axios';


function Home() {
  const navigate = useNavigate();
  const [bodys, setBody] = useState(false);
  const [isTeacher, setisTeacher] = useState(false);
  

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
        // navigate('/student-home')// need to uncomment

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
  }
  useEffect(() => {
      getUserStatus()
  }, []);
  const footerRef = useRef(null);

  const handleAboutUsClick = () => {
    footerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCoursesClick = () => {

  };

  return (
    <>
    {bodys === true?
    <>
    <Header 
      onAboutUsClick={handleAboutUsClick}
      onCoursesClick={handleCoursesClick} 
      props={{teacher:isTeacher}}
    />
    <div className="App">

      <main>
        <Hero />
        <Stats />
        <Features />
        <Feedback />
      </main>
      <div ref={footerRef}>
        <Footer />
      </div>
    </div>
    </>:null
  }
  </>
  );
}

export default Home;