import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section">
      <div className="hero-shell">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="eyebrow"><span className="status-dot" /> Full-stack engineering · Data systems</div>
          <h1>I build products from the interface to the <span>database.</span></h1>
          <p className="hero-summary">
            I work across React interfaces, Node.js APIs and PostgreSQL data layers. At Questor, I bring that engineering perspective to business-critical ERP systems and data workflows.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={scrollToProjects}>
              Explore full-stack projects <ArrowDown size={16} aria-hidden="true" />
            </button>
            <a className="button button-secondary" href="/CV.pdf" target="_blank" rel="noreferrer">
              Download full-stack CV <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Based in Brazil · Open to relevant opportunities</div>
        </motion.div>

        <motion.aside className="hero-note" aria-label="Full-stack technologies and professional experience" initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}>
          <span className="hero-note-label">Across the stack</span>
          <p>React / Next.js<br />Node.js / Express<br />PostgreSQL</p>
          <div className="hero-note-rule" />
          <span className="hero-note-label">At work</span>
          <p className="hero-note-tools">ERP systems <i /> SQL <i /> Integrations</p>
        </motion.aside>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Selected full-stack work</span><span>01 — 03</span></div>
    </section>
  );
};

export default Hero;
