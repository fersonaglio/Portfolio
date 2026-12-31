import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section">
      <div className="hero-shell">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="eyebrow"><span className="status-dot" /> Career direction · Backend &amp; internal tools</div>
          <h1>Moving toward backend software and <span>internal tools.</span></h1>
          <p className="hero-summary">
            At Questor, I investigate ERP application and data issues using SQL, logs, and structured checks. My personal projects give me hands-on practice with Node.js, TypeScript, React, PostgreSQL, and APIs.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={scrollToProjects}>
              Explore selected projects <ArrowDown size={16} aria-hidden="true" />
            </button>
            <a className="button button-secondary" href="#contact">
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Chapecó, Brazil · Open to relocation across Europe</div>
        </motion.div>

        <motion.aside className="hero-note" aria-label="Personal project stack and professional experience" initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}>
          <span className="hero-note-label">Personal projects</span>
          <p>Node.js / Express<br />TypeScript / React<br />PostgreSQL</p>
          <div className="hero-note-rule" />
          <span className="hero-note-label">Professional experience</span>
          <p className="hero-note-tools">ERP applications <i /> SQL <i /> Data investigation</p>
        </motion.aside>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Selected software projects</span><span>01 — 03</span></div>
    </section>
  );
};

export default Hero;
