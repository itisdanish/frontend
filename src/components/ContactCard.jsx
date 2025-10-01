// components/ContactCard.jsx
import React from 'react';

const ContactCard = ({ img, name, contactNo, onCall, onMenu }) => {
  return (
    <div className='interaction'>
      <img src={img} alt={name} />
      <div className='interaction-details'>
        <div className='title'>{name}</div>
        <div className='subtitle'>{contactNo}</div>
      </div>

      {/* Call Icon */}
      <div
        className='interaction-time'
        style={{ cursor: 'pointer', marginRight: '8px' }}
        onClick={onCall}
      >
        📞
      </div>

      {/* Three Dot Menu */}
      <div
        className='interaction-time'
        style={{ cursor: 'pointer' }}
        onClick={onMenu}
      >
        ⋮
      </div>
    </div>
  );
};

export default ContactCard;
