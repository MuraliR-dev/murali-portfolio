import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCode, FiFolder, FiZap, FiBriefcase } from 'react-icons/fi';
import './LearningJourney.css';

const JOURNEY = [
  { year: '2021', icon: <FiBookOpen />, title: "Started My Bachelor's Degree" },
  { year: '2022 - 2023', icon: <FiCode />, title: 'With Interest in Web Development' },
  { year: '2024', icon: <FiFolder />, title: 'Learned HTML, CSS, and JavaScript' },
  {
    year: '2024 - 2025',
    icon: <FiZap />,
    title: 'Finished My Degree and I Joined the Academy to learn MERN Stack',
  },
  {
    year: '2026',
    icon: <FiBriefcase />,
    title: 'Building small projects and gaining real-world experience',
  },
];

const LearningJourney = () => {
  return (
    <section id="learning-journey" className="journey">
      <div className="section-container">
        <span className="section-label">Learning Journey</span>

        <div className="journey__timeline">
          {JOURNEY.map((item, i) => (
            <motion.div
              className="journey__item"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <span className="journey__icon" aria-hidden="true">
                {item.icon}
              </span>
              {i !== JOURNEY.length - 1 && <span className="journey__line" />}

              <div className="journey__content">
                <p className="journey__year">{item.year}</p>
                <p className="journey__title">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningJourney;