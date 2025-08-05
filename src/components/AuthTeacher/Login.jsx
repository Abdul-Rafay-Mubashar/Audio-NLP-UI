import React, { useState, useEffect } from 'react';
import { FiMail, FiEye, FiEyeOff } from 'react-icons/fi';
import './Login.css';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';
import Sucess from '../Loading/SucessAlerts';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';



import axios from 'axios';


const Login = ({ onSwitch, onLoginSuccess }) => {  // Added onLoginSuccess prop
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [sucess, setSucess] = useState(false);
  const [msg, setMsg] = useState(undefined);
  const [type, setType] = useState(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [body, setBody] = useState(false);
  
  const navigate = useNavigate();
  const handleChange = (e) => {

  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  useEffect(() => {
    if (sucess === true) {
      setError(false)
    }
  }, [sucess])

  useEffect(() => {
    if (error === true) {
      setSucess(false)
    }
  }, [error])

  const handleSubmit = async (e) => {
    console.log(email, password)
    setLoading(true)
    if (!email || !password) {
      setMsg('Please fill in both email and password')
      setType('Alert')
      setLoading(false)
      setError(true)
      return;
    }
    try {
      const response = await axios.post('/api/teacher/login/', {
        email,
        password,
      },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      if (response.status === 200) {
        localStorage.setItem('authToken', response.data.access_token);
        setType("Sucess")
        setMsg("Login Sucessful");
        setLoading(false)
        setSucess(true)
        navigate("/homes")
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setMsg(error.response.data.detail)
          setType('Alert')
          setError(true)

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
      setLoading(false)

    }
  };
  const getUserStatus = async() => {
    try {
    const token = localStorage.getItem('authToken');
     const response = await axios.get('/api/teacher/getteacherbyJWT', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
        
      })
      console.log("Teacher is active")
      const user = response.data
      if (!user.is_admin){
        navigate('/student-home')
        return
      }
      navigate('/homes')

    } catch (error) {
      console.log("Expired authcode or local storage empty")
      setBody(true)

  }
  }
  useEffect(()=>{
    getUserStatus()
  },[])
  return (
    <>
    {!body ? (null):(
    <>
      {loading ? <Loading></Loading> : null}

      <div className="auth-container">

        <div className="auth-card">
          <h1 className="auth-title">Welcome Back</h1>


          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}
          {sucess ? <Sucess Type={type} Msg={msg} ></Sucess> : null}
          <form onSubmit={handleSubmit} className="auth-form">

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-with-icon">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                {showPassword ? (
                  <FiEyeOff
                    className="input-icon clickable"
                    onClick={togglePasswordVisibility}
                  />
                ) : (
                  <FiEye
                    className="input-icon clickable"

                  />
                )}
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button type='button' className="auth-submit-button" onClick={handleSubmit}>Login</button>
          </form>
          <br></br>
          <p className="divider">Or continue as <Link to="/Authentication"> student</Link></p>


          <p className="auth-tagline">
            Revolutionizing learning with the "power of voice and Artificial Intelligence."
          </p>
        </div>
      </div>
    </>)}</>
  );
};

export default Login;