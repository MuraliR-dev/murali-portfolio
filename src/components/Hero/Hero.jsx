import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Hero.css';
import heroImage from "../../assets/images/hero-img.png";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="section-container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="hero__greeting">Hi, I'm</p>
          <h1 className="hero__name gradient-text">Murali</h1>
          <h2 className="hero__title">
            <span className="gradient-text">MERN</span> Stack Developer
          </h2>
          <p className="hero__desc">
            I build responsive and user-friendly web applications using
            MongoDB, Express.js, React.js and Node.js.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn-primary">
              <FiArrowRight /> View My Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FiDownload />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials">
            <a
              href="https://github.com/MuraliR-dev"
              target="_blank"
              rel="noreferrer"
              className="hero__social-icon"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/murali-r-a28065329/"
              target="_blank"
              rel="noreferrer"
              className="hero__social-icon"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href="mailto:muralirangasamy8@gmail.com"
              className="hero__social-icon"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero__visual-glow" />

          <div className="hero__illustration">
            <img
              src={heroImage}
              alt="Murali Developer"
              className="hero__developer-image"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;