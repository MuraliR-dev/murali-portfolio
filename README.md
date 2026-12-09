# Murali — MERN Stack Developer Portfolio

A pixel-inspired, dark-themed, neon-purple portfolio website built with **Create React App**, plain CSS, **React Icons**, **Framer Motion**, and **GSAP**.

## Tech Stack

- React.js (Create React App)
- CSS (component-scoped stylesheets, no framework)
- JavaScript
- react-icons
- framer-motion
- gsap

## Getting Started

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

To create a production build:

```bash
npm run build
```

## Project Structure

```
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── projects/
├── components/
│   ├── Navbar/
│   ├── Hero/
│   ├── About/
│   ├── Skills/
│   ├── SkillProficiency/
│   ├── Projects/
│   ├── Statistics/
│   ├── LearningJourney/
│   ├── ResumeCTA/
│   ├── Contact/
│   └── Footer/
├── App.js
├── App.css
├── index.js
└── index.css
```

## Sections

1. **Navbar** – sticky nav with active-link underline (Framer Motion `layoutId`) and mobile hamburger menu.
2. **Hero** – intro, name, title, CTA buttons, social links, and a floating-tech-icon illustration with neon glows.
3. **About Me** – profile image + bio + 4 feature stat cards.
4. **Technical Skills** – 12 neon hover skill cards (HTML5, CSS3, JS, React, Node, Express, MongoDB, MySQL, Git, GitHub, REST API, JWT).
5. **Skill Proficiency** – auto-playing circular progress carousel (pauses on hover), prev/next buttons, pagination dots, and a clickable skill timeline.
6. **Featured Projects** – 3 project cards with tags and Live Demo / GitHub buttons.
7. **Statistics** – quick stat strip.
8. **Learning Journey** – horizontal (responsive-to-vertical) timeline with connecting lines and icons.
9. **Resume CTA** – full-width glowing call-to-action card.
10. **Contact** – working (client-side) contact form + contact details + socials.
11. **Footer** – copyright and social links.

## Notes

- Replace the placeholder emoji illustrations in `Hero` and `About` with real images by dropping files into `src/assets/images` and importing them.
- Add your actual `resume.pdf` to the `public/` folder so the Download Resume buttons work.
- Update social links, email, and phone number in `Hero.jsx`, `Contact.jsx`, and `Footer.jsx`.
- Update Live Demo / GitHub links in `Projects.jsx`.

## License

Personal portfolio project — free to customize and use.
