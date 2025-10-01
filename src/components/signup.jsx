// pages/Signup.jsx
import React, { useState } from 'react';
import './Auth.css';

const Signup = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, password });
  };

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            type='text'
            placeholder='Full name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type='email'
            placeholder='Email address'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Create password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type='submit'>Sign Up</button>
        </form>
        <p className='switch-text'>
          Already have an account? <a href='/login'>Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
