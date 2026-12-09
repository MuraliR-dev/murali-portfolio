import React from 'react';
import { motion } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiArrowRight,
  FiShoppingCart,
  FiTrendingUp,
  FiMessageSquare,
} from 'react-icons/fi';
import './Projects.css';

const PROJECTS = [
  {
    title: 'MERN E-Commerce Website',
    description:
      'Full-stack e-commerce website with authentication, products, cart, orders and admin dashboard.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    icon: <FiShoppingCart />,
    demo: '#',
    github: '#',
  },
  {
    title: 'Lead Management System',
    description:
      'Lead management system with CRUD operations, search, filtering, pagination and reports.',
    tags: ['React', 'Node.js', 'Express', 'MySQL'],
    icon: <FiTrendingUp />,
    demo: '#',
    github: '#',
  },
  {
    title: 'AI Chatbot',
    description: 'AI-powered chatbot using modern APIs with responsive and clean UI.',
    tags: ['React', 'Node.js', 'Express', 'AI API'],
    icon: <FiMessageSquare />,
    demo: '#',
    github: '#',
  },
];

// real URL irundha mattum new tab la open aagum
const linkProps = (url) =>
  url && url !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <div className="projects__header">
          <span className="section-label" style={{ marginBottom: 0 }}>
            Featured Projects
          </span>
          <a href="#projects" className="projects__view-all">
            View All Projects <FiArrowRight />
          </a>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project, i) => (
            <motion.div
              className="projects__card"
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="projects__preview">
                <span className="projects__preview-icon" aria-hidden="true">
                  {project.icon}
                </span>
              </div>

              <div className="projects__body">
                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__desc">{project.description}</p>

                <div className="projects__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="projects__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="projects__actions">
                  <a
                    href={project.demo}
                    className="projects__demo-btn"
                    {...linkProps(project.demo)}
                  >
                    Live Demo <FiExternalLink />
                  </a>
                  <a
                    href={project.github}
                    className="projects__github-btn"
                    {...linkProps(project.github)}
                  >
                    <FiGithub /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;