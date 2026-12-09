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
          <a
            href="https://github.com/MuraliR-dev"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/murali-r-a28065329/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a href="mailto:muralirangasamy8@gmail.com" aria-label="Email">
            <FiMail />
          </a>
        </div>

        <p className="footer__credit">
          Built with <FiHeart className="footer__heart" aria-label="love" /> and lots of ☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;