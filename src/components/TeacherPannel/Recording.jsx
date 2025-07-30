import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaChevronDown, FaMicrophone, FaStop, FaCheck, FaTimes } from 'react-icons/fa';
import './Recording.css';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';


const Recording = () => {
  const [isMenuOpen] = useState(false);
  const [isTeacherDropdownOpen, setIsTeacherDropdownOpen] = useState(false);
  // const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showSubmitButton, setShowSubmitButton] = useState(false);
  const [showEndButton, setShowEndButton] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  const timerRef = useRef(null);

  let mediaRecorder = null;
  let audioChunks = [];
  let audioBlob = null;
  let audioUrl = null;

const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const [audioURL, setAudioURL] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const [isStart, setisStart] = useState(true);
  const [isStop, setIsStop] = useState(false);
  const [isResume, setIsResume] = useState(false);
  const [isEnd, setIsEnd] = useState(false);
  const navigate = useNavigate();






  const startRecording = async () => {
    setIsEnd(false)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setisStart(false)
      console.log("Recording started");
    } catch (err) {
      console.error("Failed to start recording:", err);
    }
  };

  const pauseRecording = () => {
    const mediaRecorder = mediaRecorderRef.current;
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.pause();
      setIsResume(true)
      setIsRecording(false)
      setIsStop(true)
      console.log("Recording paused");
    }
  };

  const resumeRecording = () => {
    const mediaRecorder = mediaRecorderRef.current;
    if (mediaRecorder && mediaRecorder.state === "paused") {
      mediaRecorder.resume();
      setIsPaused(false);
      setIsStop(false)
      setIsResume(false)
      setIsRecording(true)

      console.log("Recording resumed");
    }
  };

const stopRecording = () => {
  const mediaRecorder = mediaRecorderRef.current;
  if (mediaRecorder && (mediaRecorder.state === "recording" || mediaRecorder.state === "paused")) {
    setIsEnd(true)
    setIsPaused(false);
    setisStart(true);
    setIsRecording(false);
    setIsResume(false);
    setIsStop(false);
    console.log("Recording stopped");

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      const audioFile = new File([audioBlob], 'recording.webm', { type: 'audio/webm' });
      console.log("FILE SIZE:", audioFile.size); // confirm non-zero size here
      const url = URL.createObjectURL(audioBlob);
      setAudioURL(url);
      uploadLectureAudio(audioFile);
    };

    mediaRecorder.stop();
  }
};

  const toggleTeacherDropdown = () => {
    setIsTeacherDropdownOpen(!isTeacherDropdownOpen);
  };

  const handleStartStop = () => {
    if (!isRecording) {
      // Start recording
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      setShowEndButton(false);
    } else {
      // Stop recording
      setIsRecording(false);
      clearInterval(timerRef.current);
      setShowSubmitButton(true);
    }
  };

  const handleSubmitLecture = () => {
    setShowConfirmation(true);
  };

  const handleEndLecture = () => {
    setIsRecording(false);
    setShowSubmitButton(false);
    setShowEndButton(false);
    clearInterval(timerRef.current);
    setRecordingTime(0);
  };

  const confirmSubmit = () => {
    setShowConfirmation(false);
    setShowSubmitButton(false);
    setShowEndButton(true);
  };

  const cancelSubmit = () => {
    setShowConfirmation(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const uploadLectureAudio = async (file) =>{
    const token = localStorage.getItem('authToken');
    const courseName = localStorage.getItem('Course');
    const courseSection = localStorage.getItem('Section');
    const lectureNo = parseInt(localStorage.getItem('lectureNo'))
    console.log("TYPE: ", typeof file);
    console.log("FILE SIZE: ", file.size);

    const formData = new FormData();
    formData.append('audio', file);
    formData.append('course_name', courseName)
    formData.append('lecture_no', lectureNo+1)
    formData.append('course_section', courseSection)
    const response = await axios.post('/api/recorder/add', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        },
        
      })
  }

    const endLecture = async () =>{
    const token = localStorage.getItem('authToken');
    const courseName = localStorage.getItem('Course');
    const courseSection = localStorage.getItem('Section');
    const lectureNo = parseInt(localStorage.getItem('lectureNo'))


    const formData = new FormData();
    formData.append('course_name', courseName)
    formData.append('lecture_no', lectureNo+1)
    formData.append('course_section', courseSection)
    const response = await axios.post('/api/notes/add', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        },
        
      })
    navigate("/homes")
  }

  return (
    <div className="teacher-panel-container">
      <header className="header">
        <div className="logo">Logo</div>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home">Home</a>

          <div className="dropdown">
            <div className="dropdown-header" onClick={toggleTeacherDropdown}>
              <a href="#teacher" className="dropdown-toggle">Teacher Panel</a>
              <FaChevronDown className={`dropdown-arrow ${isTeacherDropdownOpen ? 'open' : ''}`} />
            </div>
            <div className={`dropdown-menu ${isTeacherDropdownOpen ? 'open' : ''}`}>
              <a href="../courses">Courses</a>
              <a href="#record-lectures">Record Lectures</a>
              <a href="#quiz-generation">Quiz Generation</a>
            </div>
          </div>

          <a href="#records">Records</a>
          <a href="#about">About Us</a>

          <div className="search-container">
            <input type="text" placeholder="Search" />
            <FaSearch className="search-icon" />
          </div>
        </div>

        <div className="user-icon">
          <button>Login/SignUp</button>
        </div>
      </header>

      <div className="recording-controls">
        <div className="recording-status">
          {isRecording && (
            <div className="recording-indicator">
              <div className="pulse-dot"></div>
              <span>REC</span>
              <div className="recording-timer">{formatTime(recordingTime)}</div>
            </div>
          )}
        </div>

        {isRecording === true ? <button
          className={`record-button ${isRecording ? 'recording' : ''}`}
          onClick={pauseRecording}
        >
          <FaStop />
          Pause Recording
          {<div className="pulse-ring"></div>}

        </button> :null
        }
        {isStart === true ? <button
          className={`record-button ${isRecording ? 'recording' : ''}`}
          onClick={startRecording}
        >
          <FaStop />
          Start Recording
          {<div className="pulse-ring"></div>}

        </button> :null
        }
        {isResume == true ? <button
          className={`record-button ${isRecording ? 'recording' : ''}`}
          onClick={resumeRecording}
        >
          <FaStop />
          Resume Recording
          {isRecording && <div className="pulse-ring"></div>}

        </button> :null

        }
        {isStop == true ? <button
          className={`record-button ${isRecording ? 'recording' : ''}`}
          onClick={stopRecording}
        >
          <FaStop />
          Stop recording
          {isRecording && <div className="pulse-ring"></div>}

        </button> :null

        }
        {isEnd == true ?
          <button
            className="end-button"
            onClick={endLecture}
          >
            <FaTimes /> End Lecture
          </button>:null
        }

        {showSubmitButton && (
          <div className="action-buttons">
            <button
              className="submit-button"
              onClick={handleSubmitLecture}
            >
              <FaCheck /> Submit Lecture
            </button>
            <button
              className="end-button"
              onClick={handleEndLecture}
            >
              <FaTimes /> End Lecture
            </button>
          </div>
        )}
        <a href={audioURL} download="recording.webm">
            Download Recording
        </a>

        {showEndButton && (
          <button
            className="end-button"
            onClick={handleEndLecture}
          >
            <FaTimes /> End Session
          </button>
        )}
      </div>

      {showConfirmation && (
        <div className="confirmation-modal">
          <div className="confirmation-content">
            <h3>Confirm Submission</h3>
            <p>Are you sure you want to submit this lecture?</p>
            <div className="confirmation-buttons">
              <button onClick={confirmSubmit}>Yes, Submit</button>
              <button onClick={cancelSubmit}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recording;