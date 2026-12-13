import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';

const Hero = () => {
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section">
      <div className="hero-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Application &amp; Database Support</div>
          <h1>I help keep business applications and data <span>reliable.</span></h1>
          <p className="hero-summary">
            I investigate ERP and data issues with SQL, logs and structured troubleshooting, and build projects that help me understand the systems behind the work.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={scrollToProjects}>
              Explore selected work <ArrowDown size={16} aria-hidden="true" />
            </button>
            <a className="button button-secondary" href="/CV.pdf" target="_blank" rel="noreferrer">
              View résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Based in Brazil · Open to relevant opportunities</div>
        </div>

        <aside className="hero-note" aria-label="Professional focus">
          <span className="hero-note-label">Current focus</span>
          <p>ERP support<br />SQL investigation<br />Data validation</p>
          <div className="hero-note-rule" />
          <span className="hero-note-label">Tools I use</span>
          <p className="hero-note-tools">PostgreSQL <i /> Firebird <i /> SQL</p>
        </aside>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Selected work</span><span>01 — 03</span></div>
    </section>
  );
};

export default Hero;
