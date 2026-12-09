import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import './Contact.css';
import contactbottom from '../../assets/images/contact-bottom.png'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    alert('Thanks for reaching out! I will get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <span className="section-label">Contact Me</span>

        <div className="contact__grid">
          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact__row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn-primary contact__submit">
              Send Message <FiSend />
            </button>
          </motion.form>

          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="contact__info-item">
              <FiMail className="contact__info-icon" />
              <span>muralirangasamy8@gmail.com</span>
            </div>
            <div className="contact__info-item">
              <FiPhone className="contact__info-icon" />
              <span>+91 9361606884</span>
            </div>
            <div className="contact__info-item">
              <FiMapPin className="contact__info-icon" />
              <span>Gobichettipalayam, Tamil Nadu, India</span>
            </div>

            <div className="contact__socials">
              <a href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
              <a href="mailto:murali@example.com"><FiMail /></a>
            </div>

            <div className="contact__illustration">
              <img
                src={contactbottom}
                alt="Contact Illustration"
              />
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
