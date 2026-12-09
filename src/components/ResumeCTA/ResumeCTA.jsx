import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiFileText } from 'react-icons/fi';
import './ResumeCTA.css';

const ResumeCTA = () => {
  return (
    <section id="resume" className="resume-cta">
      <div className="section-container">
        <motion.div
          className="resume-cta__card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="resume-cta__glow" />

          <div className="resume-cta__left">
            <span className="resume-cta__icon" aria-hidden="true">
              <FiFileText />
            </span>
            <div className="resume-cta__text">
              <h3 className="resume-cta__title">Interested in my profile?</h3>
              <p className="resume-cta__desc">
                Download my resume to know more about my skills, projects and educational
                background.
              </p>
            </div>
          </div>

          <a href="/resume.pdf" download className="btn-primary resume-cta__btn">
            Download Resume <FiDownload />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeCTA;