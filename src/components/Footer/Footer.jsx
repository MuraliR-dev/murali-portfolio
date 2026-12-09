import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-container footer__container">
        <p className="footer__copyright">© {year} Murali. All rights reserved.</p>

        <div className="footer__socials">
          <a href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a href="mailto:murali@example.com"><FiMail /></a>
        </div>

        <p className="footer__credit">
          Built with <FiHeart className="footer__heart" /> and lots of ☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;
