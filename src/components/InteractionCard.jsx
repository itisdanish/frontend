// components/InteractionCard.jsx
import React from 'react';

const InteractionCard = ({ img, title, subtitle, time }) => {
  return (
    <div className='interaction'>
      <img src={img} alt={title} />
      <div className='interaction-details'>
        <div className='title'>{title}</div>
        <div className='subtitle'>{subtitle}</div>
      </div>
      <div className='interaction-time'>{time}</div>
    </div>
  );
};

export default InteractionCard;
