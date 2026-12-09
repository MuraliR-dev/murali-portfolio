import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import SkillProficiency from './components/SkillProficiency/SkillProficiency';
import Projects from './components/Projects/Projects';
import Statistics from './components/Statistics/Statistics';
import LearningJourney from './components/LearningJourney/LearningJourney';
import ResumeCTA from './components/ResumeCTA/ResumeCTA';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <SkillProficiency />
        <Projects />
        <Statistics />
        <LearningJourney />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
