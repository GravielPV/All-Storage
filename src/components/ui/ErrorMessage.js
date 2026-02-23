import React from 'react';
import './ErrorMessage.css';
import { FiAlertTriangle } from 'react-icons/fi';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-message">
      <FiAlertTriangle className="error-message__icon" />
      <h3 className="error-message__title">Something went wrong</h3>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button className="error-message__btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default React.memo(ErrorMessage);
