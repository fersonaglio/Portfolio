import { BriefcaseBusiness, GraduationCap } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const experience = [
  {
    role: 'Application / Database Support',
    company: 'Questor Sistemas',
    period: 'Oct 2025 — Present',
    detail: 'Investigate ERP application and data issues with SQL, logs and structured checks; validate updates and migrations, prepare reports and document findings.',
  },
  {
    role: 'Database Support Analyst',
    company: 'Questor Sistemas',
    period: 'May 2025 — Sep 2025',
    detail: 'Worked in database-focused ERP support and investigation within application environments involving PostgreSQL and Firebird.',
  },
  {
    role: 'Application Support Analyst',
    company: 'Questor Sistemas',
    period: 'Dec 2024 — May 2025',
    detail: 'Supported ERP applications and investigated application issues using structured diagnostic steps.',
  },
  {
    role: 'Computer Maintenance Technician',
    company: 'AGP Tecnologia e Informação',
    period: 'Nov 2024 — Dec 2024',
    detail: 'Maintained computers, networks and servers, including structured cabling and network-point identification.',
  },
  {
    role: 'Computer Support Analyst',
    company: 'UCEFF',
    period: 'Apr 2022 — May 2024',
    detail: 'Supported software, hardware, network connectivity and workstations; documented recurring solutions and supported student-record processes.',
  },
];

const About = () => (
  <section id="about" className="section about-section">
    <div className="content-shell">
      <ScrollReveal className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">A little about me</p>
          <h2>From ERP data work to backend software.</h2>
        </div>
          <p className="section-intro">Professional ERP and data work is separate from the personal software projects I use to build backend experience.</p>
      </ScrollReveal>

      <div className="about-grid">
        <ScrollReveal className="about-story" direction="left">
          <p>My career direction is backend software and internal tools. Personal projects provide hands-on practice with Node.js, TypeScript, React, PostgreSQL, APIs, data sync and real-time updates.</p>
          <p>At Questor Sistemas, I investigate ERP application and data issues using SQL, logs and structured checks. I validate updates and migrations, prepare reports and document technical findings. My work involves application environments with PostgreSQL and Firebird.</p>
        </ScrollReveal>

        <ScrollReveal className="experience-panel" direction="right">
          <div className="panel-title"><BriefcaseBusiness size={17} aria-hidden="true" /><h3>Experience</h3></div>
          <div className="timeline">
            {experience.map((item, index) => (
              <ScrollReveal key={`${item.company}-${item.period}`} delay={index * 0.08}>
              <article className="timeline-item">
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
