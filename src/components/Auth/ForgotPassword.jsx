import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from '../Loading/Loading';
import Danger from '../Loading/DangerAlerts';



const ForgotPassword = ({ onBackToLogin, onEmailSubmitted }) => {
  const [email, setEmail] = useState('');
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
    try {
      const response = await axios.post('/api/users/forgetpassword/', {
        email,
      },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        });
      console.log(response.status)
      if (response.status === 200) {
        localStorage.setItem('email', email);
        setMsg("Code recive on your email");
        setType("Sucess")
        setLoading(false)
        setSucess(true)
        onEmailSubmitted()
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
          setError(true)      }
      else {
        setType("Alert")
        setMsg("An unexpected error occurred")
        setError(true)     
      }
      setLoading(false)

    }
    console.log('Forgot password submitted:', email);
  };

  return (
    <>
      {loading ? <Loading></Loading> : null}

      <div className="form-container">
        <h1>Forgot Password</h1>

        <form onSubmit={handleSubmit}>
          {error ? <Danger Type={type} Msg={msg} ></Danger> : null}
          <div className="form-group">
            <input
              type="email"
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="button" onClick={handleSubmit} className="submit-btn">Get Code</button>
        </form>

        <button onClick={onBackToLogin} className="back-btn">Back to login</button>
      </div>
    </>
  );
};

export default ForgotPassword;