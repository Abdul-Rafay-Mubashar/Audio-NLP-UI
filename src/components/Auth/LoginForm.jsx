import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';
import Sucess from '../Loading/SucessAlerts';


import axios from 'axios';

const LoginForm = ({ onSignupClick, onForgotPasswordClick, onLoginClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [sucess, setSucess] = useState(false);
  const [msg, setMsg] = useState(undefined);
  const [type, setType] = useState(undefined);
  const [body, setbody] = useState(false);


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
      if (user.is_admin){
        navigate('/homes')
        return
      }
        navigate('/homes')

    } catch (error) {
      console.log("Expired authcode or local storage empty")
      setbody(true)
  }
  }

  useEffect(()=>{
    if(sucess===true){
      setError(false)
    }
  },[sucess])

  useEffect(()=>{
    if(error===true){
      setSucess(false)
    }
  },[error])

  useEffect(()=>{
    getUserStatus()
  },[])

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();
    if (!email || !password) {
      setMsg('Please fill in both email and password')
      setType('Alert')
      setLoading(false)
      setError(true)
      return;
    }
    try {
      const response = await axios.post('/api/users/login/', {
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
        navigate('/homes')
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

  const handleSocialLogin = async (provider, response) => {
    try {
      console.log(`${provider} login response:`, response);

      // Send the token to your backend for verification
      const res = await fetch(`/api/auth/${provider.toLowerCase()}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: response.accessToken || response.credential,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `${provider} login failed`);
      }

      // Store the authentication token
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      console.log(`${provider} login successful`);
      navigate('../HomePage/HeroSection');

    } catch (error) {
      console.error(`${provider} login error:`, error);
      alert(error.message || `Error logging in with ${provider}`);
    }
  };

  return (
    <>
    {!body ? (null):(
    <>
      {loading ? <Loading></Loading> : null}

      <div className="form-container">
        <h1>Welcome Back</h1>

        <form onSubmit={handleSubmit}>
          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}
          {sucess ? <Sucess Type={type} Msg={msg} ></Sucess> : null}
          <div className="form-group">
            <div className="input-with-icon">
              <FaEnvelope className="input-icons" />
              <input
                type="email"
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-with-icon">
              <FaLock className="input-icons" />
              <input
                type="password"
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button onClick={onForgotPasswordClick} className="links-btn">Forgotten Password?</button>
          </div>

          <button onClick={handleSubmit} type='button' className="submit-btn">Login</button>
        </form>

        <div className="social-login">
          <p className="divider">Or continue as <Link to="/teacherauth"> teacher</Link></p>
          <div className="social-icons">
            <button
              className="social-btn google"
              onClick={() => handleSocialLogin('Google')}
              aria-label="Login with Google"
            >
              <FcGoogle />
            </button>
            <button
              className="social-btn facebook"
              onClick={() => handleSocialLogin('Facebook')}
              aria-label="Login with Facebook"
            >
              <FaFacebook />
            </button>
            <button
              className="social-btn twitter"
              onClick={() => handleSocialLogin('Twitter')}
              aria-label="Login with Twitter"
            >
              <FaTwitter />
            </button>
            <button
              className="social-btn instagram"
              onClick={() => handleSocialLogin('Instagram')}
              aria-label="Login with Instagram"
            >
              <FaInstagram />
            </button>
          </div>
        </div>

        <p className="switch-form">
          Need an account? <button onClick={onSignupClick} className="link-btn">Sign-Up</button>
        </p>
      </div>
    </>)}</>
  );
};

export default LoginForm;