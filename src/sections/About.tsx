import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const experience = [
  {
    role: 'Software & Database Engineer',
    company: 'Questor Sistemas',
    period: 'Oct 2025 — Present',
    detail: 'Working with enterprise ERP data, SQL reporting, integrations, database changes and technical investigations.',
  },
  {
    role: 'Frontend / Web Developer',
    company: 'FDG Code',
    period: 'Nov 2024 — Dec 2024',
    detail: 'Built responsive client websites from initial briefing through implementation, hosting and domain setup.',
  },
  {
    role: 'Computer Support Analyst',
    company: 'UCEFF',
    period: 'Apr 2022 — May 2024',
    detail: 'Supported institutional users across software, hardware, networks and workstation environments.',
  },
];

const About = () => (
  <section id="about" className="section about-section">
    <div className="content-shell">
      <ScrollReveal className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">A little about me</p>
          <h2>Product engineering, grounded in data.</h2>
        </div>
        <p className="section-intro">My database and ERP work informs how I design reliable application features, APIs and data flows.</p>
      </ScrollReveal>

      <div className="about-grid">
        <ScrollReveal className="about-story" direction="left">
          <p>I build across the stack: React and Next.js interfaces, Node.js services and PostgreSQL data models. TailCash and Glimpse let me work through real product concerns such as offline sync, authentication, secure data access, uploads and live updates.</p>
          <p>At Questor Sistemas, I work close to production ERP data and integrations, using SQL and structured diagnostics to understand how changes affect business workflows. That experience keeps my product work grounded in reliability and data integrity.</p>
          <a className="text-link" href="/CV.pdf" target="_blank" rel="noreferrer">Download my full-stack CV <ArrowUpRight size={15} aria-hidden="true" /></a>
        </ScrollReveal>

        <ScrollReveal className="experience-panel" direction="right">
          <div className="panel-title"><BriefcaseBusiness size={17} aria-hidden="true" /><h3>Experience</h3></div>
          <div className="timeline">
            {experience.map((item, index) => (
              <ScrollReveal key={item.company} delay={index * 0.08}>
              <article className="timeline-item" key={item.company}>
                <span className="timeline-dot" aria-hidden="true" />
                <p className="timeline-role">{item.role}</p>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-period">{item.period}</p>
                <p className="timeline-detail">{item.detail}</p>
                {index < experience.length - 1 && <span className="timeline-line" aria-hidden="true" />}
              </article>
              </ScrollReveal>
            ))}
          </div>
          <div className="education-row">
            <GraduationCap size={17} aria-hidden="true" />
            <div><strong>Information Systems</strong><span>Universidade Estácio de Sá · 2025</span></div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default About;
