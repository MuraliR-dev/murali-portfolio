import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub,
} from 'react-icons/fa';
import { SiExpress, SiMongodb, SiMysql, SiJsonwebtokens } from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import './Skills.css';

const SKILLS = [
  { name: 'HTML5', icon: <FaHtml5 />, color: '#e34f26' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#2965f1' },
  { name: 'JavaScript', icon: <FaJs />, color: '#f7df1e' },
  { name: 'React.js', icon: <FaReact />, color: '#61dafb' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#68a063' },
  { name: 'Express.js', icon: <SiExpress />, color: '#ffffff' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47a248' },
  { name: 'MySQL', icon: <SiMysql />, color: '#4479a1' },
  { name: 'Git', icon: <FaGitAlt />, color: '#f05032' },
  { name: 'GitHub', icon: <FaGithub />, color: '#ffffff' },
  { name: 'REST API', icon: <TbApi />, color: '#8b5cf6' },
  { name: 'JWT', icon: <SiJsonwebtokens />, color: '#ec4899' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <span className="section-label">Technical Skills</span>

        <div className="skills__grid">
          {SKILLS.map((skill, i) => (
            <motion.div
              className="skills__card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              whileHover={{ y: -8, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span
                className="skills__icon"
                style={{ color: skill.color }}
                aria-hidden="true"
              >
                {skill.icon}
              </span>
              <p className="skills__name">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;