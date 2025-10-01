// components/SectionHeader.jsx
import React from 'react';

const SectionHeader = ({ title, linkText }) => {
  return (
    <div className='section-header'>
      <h3>{title}</h3>
      <a href='#'>{linkText}</a>
    </div>
  );
};

export default SectionHeader;
