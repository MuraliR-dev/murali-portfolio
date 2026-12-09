import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheckCircle,
} from 'react-icons/fi';
import './Contact.css';
import contactbottom from '../../assets/images/contact-bottom.png';

const EMAIL = 'muralirangasamy8@gmail.com';
const PHONE_DISPLAY = '+91 9361606884';
const PHONE_LINK = '+919361606884';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    setForm({ name: '', email: '', subject: '', message: '' });
    setSent(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSent(false), 5000);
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
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact__row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                aria-label="Your Name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                aria-label="Your Email"
                autoComplete="email"
                inputMode="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              aria-label="Your Message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-primary contact__submit">
              Send Message <FiSend />
            </button>

            {sent && (
              <p className="contact__success" role="status">
                <FiCheckCircle />
                Thanks for reaching out! I will get back to you soon.
              </p>
            )}
          </motion.form>

          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <a href={`mailto:${EMAIL}`} className="contact__info-item">
              <FiMail className="contact__info-icon" />
              <span className="contact__info-text">{EMAIL}</span>
            </a>
            <a href={`tel:${PHONE_LINK}`} className="contact__info-item">
              <FiPhone className="contact__info-icon" />
              <span className="contact__info-text">{PHONE_DISPLAY}</span>
            </a>
            <div className="contact__info-item">
              <FiMapPin className="contact__info-icon" />
              <span className="contact__info-text">Gobichettipalayam, Tamil Nadu, India</span>
            </div>

            <div className="contact__socials">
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
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <FiMail />
              </a>
            </div>

            <div className="contact__illustration">
              <img
                src={contactbottom}
                alt="Contact Illustration"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;