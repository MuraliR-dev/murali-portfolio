import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiArrowRight } from 'react-icons/fi';
import './Navbar.css';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Navbar background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll spy - active link auto update
  useEffect(() => {
    const observers = [];
    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(link.name);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close on Esc, and when screen becomes desktop size
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeMenu();
    const onResize = () => window.innerWidth > 900 && closeMenu();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [closeMenu]);

  const handleLinkClick = (name) => {
    setActive(name);
    closeMenu();
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__container">
          <a href="#home" className="navbar__logo" onClick={() => handleLinkClick('Home')}>
            <FiCode className="navbar__logo-icon" />
            <span>Murali</span>
          </a>

          {/* Desktop links */}
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`navbar__link ${active === link.name ? 'navbar__link--active' : ''}`}
                  onClick={() => handleLinkClick(link.name)}
                >
                  {link.name}
                  {active === link.name && (
                    <motion.span layoutId="nav-underline" className="navbar__underline" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="navbar__hire-btn">Hire Me</a>

          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="navbar__bar" />
            <span className="navbar__bar" />
            <span className="navbar__bar" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay + drawer (outside nav on purpose) */}
      <div
        className={`navbar__overlay ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        className={`navbar__drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__drawer-links">
          {NAV_LINKS.map((link, i) => (
            <li key={link.name} style={{ '--i': i }}>
              <a
                href={link.href}
                className={`navbar__drawer-link ${active === link.name ? 'is-active' : ''}`}
                onClick={() => handleLinkClick(link.name)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="navbar__drawer-cta"
          style={{ '--i': NAV_LINKS.length }}
          onClick={() => handleLinkClick('Contact')}
        >
          Hire Me <FiArrowRight />
        </a>
      </aside>
    </>
  );
};

export default Navbar;