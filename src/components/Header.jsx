// components/Header.jsx
import React from 'react';

const Header = ({ name, status, onLogin, onSignup }) => {
  return (
    <div className='header'>
      <div className='user-info'>
        <img src={`https://i.pravatar.cc/100?img=12`} alt='User' />
        <div className='user-text'>
          <div className='hello'>Hello {name}</div>
          <div className='status'>{status}</div>
        </div>
      </div>

      {/* Login / Signup buttons */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={onLogin}
          style={{
            background: '#2bb673',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '6px 12px',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
        <button
          onClick={onSignup}
          style={{
            background: '#f2f2f2',
            color: '#333',
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '6px 12px',
            cursor: 'pointer',
          }}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Header;
