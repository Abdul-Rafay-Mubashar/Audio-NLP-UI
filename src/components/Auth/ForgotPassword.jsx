import React, { useState } from 'react';
import axios from 'axios';


const ForgotPassword = ({ onBackToLogin, onEmailSubmitted }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = async(e) => {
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
                alert("code recive on gmail");
                localStorage.setItem('email', email);
                onEmailSubmitted()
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
            alert("An unexpected error occurred: ");
          }
    }
    console.log('Forgot password submitted:', email);
  };

  return (
    <div className="form-container">
      <h1>Forgot Password</h1>
      
      <form onSubmit={handleSubmit}>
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
  );
};

export default ForgotPassword;