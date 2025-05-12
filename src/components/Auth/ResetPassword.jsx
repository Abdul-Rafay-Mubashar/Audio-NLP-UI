import React, { useState } from 'react';
import axios from 'axios';

import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const ResetPassword = ({ email, onBackToLogin }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    var email = localStorage.getItem('email');
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords don't match!");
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
        alert("Password updated");
        onBackToLogin()

      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 404) {
          alert(error.response.data.detail);
        }
        else if (error.response.status === 500) {
          alert(error.response.data.detail);
        }
      }
      else if (error.request) {
        alert("Network Error")
      }
      else {
        alert("An unexpected error occurred: ");
      }
    }

    console.log(`Password reset for ${email}`);
    onBackToLogin();
  };

  return (
    <div className="form-container">
      <h1>Reset Password</h1>

      <form onSubmit={handleSubmit}>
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
  );
};

export default ResetPassword;