import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__text">
          © {new Date().getFullYear()} <strong>All Storage</strong> — E-Commerce Product Dashboard
        </p>
        <p className="footer__tech">Built with React · Powered by Fake Store API</p>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
