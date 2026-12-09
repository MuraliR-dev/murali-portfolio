import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './SkillProficiency.css';

const PROFICIENCY_DATA = [
  { name: 'React.js', level: 85, color: '#61dafb' },
  { name: 'JavaScript', level: 88, color: '#f7df1e' },
  { name: 'Node.js', level: 80, color: '#68a063' },
  { name: 'MongoDB', level: 78, color: '#47a248' },
  { name: 'Express.js', level: 75, color: '#ffffff' },
  { name: 'CSS3', level: 90, color: '#2965f1' },
];

const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const AUTOPLAY_MS = 2500;
const SWIPE_THRESHOLD = 40;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SkillProficiency = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const timelineRef = useRef(null);
  const touchStartX = useRef(null);
  const resumeTimer = useRef(null);

  const total = PROFICIENCY_DATA.length;

  const next = useCallback(() => {
    setIndex((p) => (p + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setIndex((p) => (p - 1 + total) % total);
  }, [total]);

  // Autoplay
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next, paused]);

  // Keep active timeline item centered (horizontal scroll only, page scroll affect aagathu)
  useEffect(() => {
    const container = timelineRef.current;
    if (!container || container.scrollWidth <= container.clientWidth) return;
    const item = container.querySelectorAll('.proficiency__timeline-item')[index];
    if (!item) return;
    const left = item.offsetLeft - (container.clientWidth - item.offsetWidth) / 2;
    container.scrollTo({
      left,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [index]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  // Swipe handlers
  const handleTouchStart = (e) => {
    clearTimeout(resumeTimer.current);
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > SWIPE_THRESHOLD) {
        if (dx < 0) next();
        else goPrev();
      }
    }
    touchStartX.current = null;
    resumeTimer.current = setTimeout(() => setPaused(false), 2500);
  };

  const current = PROFICIENCY_DATA[index];
  const offset = CIRCUMFERENCE - (current.level / 100) * CIRCUMFERENCE;

  return (
    <section id="skill-proficiency" className="proficiency">
      <div className="section-container">
        <span className="section-label">Skill Proficiency</span>

        <div
          className="proficiency__box"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="proficiency__nav proficiency__nav--prev"
            onClick={goPrev}
            aria-label="Previous skill"
          >
            <FiChevronLeft />
          </button>

          <div className="proficiency__ring-wrap">
            <svg viewBox="0 0 200 200" className="proficiency__ring" aria-hidden="true">
              <circle
                cx="100"
                cy="100"
                r={RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="12"
              />
              <motion.circle
                cx="100"
                cy="100"
                r={RADIUS}
                fill="none"
                stroke={current.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                initial={{ strokeDashoffset: CIRCUMFERENCE }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                transform="rotate(-90 100 100)"
                style={{ filter: `drop-shadow(0 0 8px ${current.color})` }}
              />
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                className="proficiency__ring-label"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4 }}
                aria-live="polite"
              >
                <span className="proficiency__percent">{current.level}%</span>
                <span className="proficiency__skill-name">{current.name}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="proficiency__nav proficiency__nav--next"
            onClick={next}
            aria-label="Next skill"
          >
            <FiChevronRight />
          </button>
        </div>

        <div className="proficiency__dots">
          {PROFICIENCY_DATA.map((skill, i) => (
            <button
              type="button"
              key={skill.name}
              className={`proficiency__dot ${i === index ? 'proficiency__dot--active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${skill.name}`}
              aria-current={i === index}
            />
          ))}
        </div>

        <div className="proficiency__timeline" ref={timelineRef}>
          {PROFICIENCY_DATA.map((skill, i) => (
            <button
              type="button"
              key={skill.name}
              className={`proficiency__timeline-item ${
                i === index ? 'proficiency__timeline-item--active' : ''
              }`}
              onClick={() => setIndex(i)}
              aria-current={i === index}
            >
              <span
                className="proficiency__timeline-dot"
                style={{ background: skill.color, boxShadow: `0 0 10px ${skill.color}` }}
              />
              <span className="proficiency__timeline-name">{skill.name}</span>
              {i !== PROFICIENCY_DATA.length - 1 && (
                <span className="proficiency__timeline-line" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillProficiency;