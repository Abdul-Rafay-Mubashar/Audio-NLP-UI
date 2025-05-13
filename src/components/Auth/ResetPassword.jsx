import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';



import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const ResetPassword = ({ email, onBackToLogin }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
    var email = localStorage.getItem('email');
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setType("Alert")
      setMsg("Passwords don't match!")
      setLoading(false)
      setError(true)
      return;
    }
    try {
      const response = await axios.post('/api/users/resetpassword/', {
        email,
        newPassword,
      },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      if (response.status === 200) {
        localStorage.removeItem(email);
        setMsg("Password updated");
        setType("Sucess")
        setLoading(false)
        setSucess(true)
        onBackToLogin()

      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 404) {
          setType("Alert")
          setMsg(error.response.data.detail)
          setError(true)
        }
        else if (error.response.status === 500) {
          setType("Alert")
          setMsg(error.response.data.detail)
          setError(true)        }
      }
      else if (error.request) {
        setType("Alert")
        setMsg("Network Error")
        setError(true)
      }
      else {
        setType("Alert")
        setMsg("An unexpected error occurred")
        setError(true)
      }
      setLoading(false)
    }

    console.log(`Password reset for ${email}`);
    onBackToLogin();
  };

  return (
    <>
      {loading ? <Loading></Loading> : null}

      <div className="form-container">
        <h1>Reset Password</h1>

        <form onSubmit={handleSubmit}>
          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}

          <div className="input-group">
            <div className="input-field">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div className="input-group">
            <div className="input-field">
              <FaLock className="input-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <span
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <button type="submit" className="auth-primary-btn">
            Save Password
          </button>
        </form>

        <button
          onClick={onBackToLogin}
          className="auth-secondary-btn"
        >
          Back to login
        </button>
      </div>
    </>
  );
};

export default ResetPassword;