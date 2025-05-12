import React, { useState } from 'react';
import axios from 'axios';


const ForgotOTP = ({ onBackToLogin, moveToReset }) => {
  const [otp, setOTP] = useState('');
    const handleSubmit = async(e) => {

    e.preventDefault();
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
                alert("code verify sucessfully");
                console.log(response)
                moveToReset()
              }
        } catch (error) {
          if(error.response){
            if (error.response.status === 404) {
              alert(error.response.data.detail);
            }
            else if (error.response.status === 500) {
              alert(error.response.data.detail);
            }
          }
          else if(error.request){
            alert("Network Error")
          }
          else {
            alert("An unexpected error occurred");
          }
    }
  };

  return (
    <div className="form-container">
      <h1>Enter OTP</h1>
      
      <form>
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
  );
};

export default ForgotOTP;