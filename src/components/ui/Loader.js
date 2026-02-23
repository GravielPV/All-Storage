import React from 'react';
import './Loader.css';

const Loader = ({ size = 'medium', text = 'Loading...' }) => {
  return (
    <div className="loader-container">
      <div className={`loader loader--${size}`}>
        <div className="loader__spinner" />
      </div>
      {text && <p className="loader__text">{text}</p>}
    </div>
  );
};

export default React.memo(Loader);
