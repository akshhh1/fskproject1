import React, { useState } from 'react';
import './LoginForm.css';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("User tried to login with:");
    console.log("Username: ", username);
    console.log("Password: ", password);

    setMessage('Login Successful! Welcome ' + username);
  };

  return (
    <div className="login-form-container">
      <h3>Admin Login</h3>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Username:
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
        </label>
        <label>
          Password:
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </label>
        <button type="submit">Login</button>
      </form>
      
      {message && <p className="login-message">{message}</p>}
    </div>
  );
};

export default LoginForm;
