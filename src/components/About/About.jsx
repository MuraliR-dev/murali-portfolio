import React from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiLayers, FiUser, FiBriefcase } from 'react-icons/fi';
import './About.css';

const FEATURE_CARDS = [
  { icon: <FiSend />, value: '3+', label: 'Projects Completed' },
  { icon: <FiLayers />, value: 'MERN', label: 'Stack' },
  { icon: <FiUser />, value: 'Fresher', label: 'Developer' },
  { icon: <FiBriefcase />, value: 'Open to', label: 'Work' },
];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <span className="section-label">About Me</span>

        <div className="about__grid">
          <motion.div
            className="about__image-wrap"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about__image">
              <span className="about__avatar" role="img" aria-label="Developer avatar">
                🧑🏻‍💻
              </span>
            </div>
          </motion.div>

          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="about__text">
              I'm Murali from Nambiyur. I completed my Bachelor's degree in Computer
              Science at Government Arts and Science College, Thittamalai. After that,
              I completed my certification in MERN Stack Development from Elysium
              Academy, Coimbatore. I have a strong foundation in web development and a
              passion for creating dynamic and responsive web applications.
            </p>

            <div className="about__cards">
              {FEATURE_CARDS.map((card, i) => (
                <motion.div
                  className="about__card"
                  key={card.label}
                  whileHover={{ y: -6 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <span className="about__card-icon" aria-hidden="true">
                    {card.icon}
                  </span>
                  <div className="about__card-text">
                    <p className="about__card-value">{card.value}</p>
                    <p className="about__card-label">{card.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;