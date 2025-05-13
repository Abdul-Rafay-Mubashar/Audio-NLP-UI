import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';



const ForgotOTP = ({ onBackToLogin, moveToReset }) => {
  const [otp, setOTP] = useState('');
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
    
    e.preventDefault();
    setLoading(true)
    var email = localStorage.getItem('email');

    try {
      const response = await axios.post('/api/users/verifyforgetpasswordotp/', {
        email,
        otp
      },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      console.log(response.status)
      if (response.status === 200) {
        setMsg("Code verify sucessfully")
        setType("Sucess")
        setLoading(false)
        setSucess(true)
        moveToReset()
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 404) {
          setType("Alert")
          setMsg(error.response.data.detail)
          setError(true)
        }
        else if (error.response.status === 400) {
          setType("Alert")
          setMsg(error.response.data.detail)
          setError(true)
        }
        else if (error.response.status === 500) {
          setType("Alert")
          setMsg(error.response.data.detail)
          setError(true)
        }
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
    
  };

  return (
    <>
      {loading ? <Loading></Loading> : null}

      <div className="form-container">
        <h1>Enter OTP</h1>

        <form>
          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}
          <div className="form-group">
            <input
              type="email"
              placeholder='Enter OTP'
              value={otp}
              onChange={(e) => setOTP(e.target.value)}
              required
            />
          </div>

          <button onClick={handleSubmit} type="button" className="submit-btn">Verify OTP</button>
        </form>

        <button onClick={onBackToLogin} className="back-btn">Back to login</button>
      </div>
    </>
  );
};

export default ForgotOTP;