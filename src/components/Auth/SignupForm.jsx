import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaTwitter, FaInstagram, FaUser, FaEnvelope, FaLock, FaGlobe } from 'react-icons/fa';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';
import Sucess from '../Loading/SucessAlerts';


const SignupForm = ({ onLoginClick }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('');
  const [admin, setAdmin] = useState(false); // make it true for registring teacher for testing only
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [sucess, setSucess] = useState(false);
  const [msg, setMsg] = useState(undefined);
  const [type, setType] = useState(undefined);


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


  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();

    var first_name = firstName
    var last_name = lastName
    var is_admin = admin

    try {
      const response = await axios.post('/api/users/adduser/', {
        first_name,
        last_name,
        is_admin,
        email,
        password
      },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      console.log(response)
      if (response.status === 201) {
        localStorage.setItem('authToken', response.data.access_token);
        setMsg(response.data.message)
        setType('Sucess')
        setLoading(false)
        setSucess(true)

      }
    } catch (error) {
      console.log(error)
      if (error.response) {
        if (error.response.status === 409) {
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
        alert("An unexpected error occurred: ");
        setMsg("An unexpected error occurred")
        setType('Alert')
        setError(true)
      }
      setLoading(false)
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Signing up with ${provider}`);
    // Add social signup logic here
  };

  return (
    <>
      {loading ? <Loading></Loading> : null}

      <div className="form-container">
        <h1>Start For Free</h1>

        <form onSubmit={handleSubmit}>
          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}
          {sucess ? <Sucess Type={type} Msg={msg} ></Sucess> : null}
          <div className="form-row">
            <div className="input-field">
              <FaUser className="input-icon" />
              <input
                type="text"
                placeholder='First Name'
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="input-field">
              <FaUser className="input-icon" />
              <input
                type="text"
                placeholder='Last Name'
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-field">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-field">
            <FaGlobe className="input-icon" />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
              className="country-select"
            >
              <option value="">Select Country</option>
              <option value="Pakistan">Pakistan</option>
              <option value="India">India</option>
              <option value="Australia">Australia</option>
            </select>
          </div>

          <div className="input-field">
            <FaLock className="input-icon" />
            <input
              type="password"
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="button" onClick={handleSubmit} className="submit-btn">Sign Up</button>
        </form>

        <div className="social-login">
          <p className="divider">Or sign up with</p>
          <div className="social-icons">
            <button
              className="social-btn google"
              onClick={() => handleSocialLogin('Google')}
              aria-label="Sign up with Google"
            >
              <FcGoogle />
            </button>
            <button
              className="social-btn facebook"
              onClick={() => handleSocialLogin('Facebook')}
              aria-label="Sign up with Facebook"
            >
              <FaFacebook />
            </button>
            <button
              className="social-btn twitter"
              onClick={() => handleSocialLogin('Twitter')}
              aria-label="Sign up with Twitter"
            >
              <FaTwitter />
            </button>
            <button
              className="social-btn instagram"
              onClick={() => handleSocialLogin('Instagram')}
              aria-label="Sign up with Instagram"
            >
              <FaInstagram />
            </button>
          </div>
        </div>

        <p className="switch-form">
          Already have account? <button onClick={onLoginClick} className="link-btn">Login</button>
        </p>
      </div>
    </>
  );
};

export default SignupForm;