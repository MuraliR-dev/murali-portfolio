import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCoffee, FiAward, FiTarget } from 'react-icons/fi';
import './Statistics.css';

const STATS = [
  { icon: <FiCode />, value: '3+', label: 'Projects Completed' },
  { icon: <FiCoffee />, value: 'MERN', label: 'Stack Developer' },
  { icon: <FiAward />, value: 'Fresher', label: 'Passionate Learner' },
  { icon: <FiTarget />, value: 'Open to Work', label: 'Ready for Opportunities' },
];

const Statistics = () => {
  return (
    <section id="statistics" className="statistics">
      <div className="section-container">
        <div className="statistics__grid">
          {STATS.map((stat, i) => (
            <motion.div
              className="statistics__card"
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className="statistics__icon" aria-hidden="true">
                {stat.icon}
              </span>
              <div className="statistics__text">
                <p className="statistics__value">{stat.value}</p>
                <p className="statistics__label">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;