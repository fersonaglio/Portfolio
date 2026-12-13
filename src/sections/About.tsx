import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';

const experience = [
  {
    role: 'Application and Database Support',
    company: 'Questor Sistemas',
    detail: 'Investigating ERP incidents, validating updates and migrations, and documenting findings for users and technical teams.',
  },
  {
    role: 'Computer Support Analyst',
    company: 'UCEFF',
    detail: 'Supported users with software, hardware, connectivity and workstation issues.',
  },
  {
    role: 'Computer, Network and Server Maintenance',
    company: 'AGP',
    detail: 'Worked on computer maintenance and network and server configuration.',
  },
];

const About = () => (
  <section id="about" className="section about-section">
    <div className="content-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">A little about me</p>
          <h2>Support starts with listening.</h2>
        </div>
        <p className="section-intro">I like turning a vague report into a clear investigation: understand the impact, trace the data, explain what happened and leave useful notes behind.</p>
      </div>

      <div className="about-grid">
        <div className="about-story">
          <p>My work sits between business applications, databases and the people who rely on them. At Questor Sistemas, I use SQL, logs and structured diagnostics to investigate ERP issues, validate changes and communicate findings.</p>
          <p>Outside work, I build small products that let me explore application and data flows hands-on. I am based in Brazil and open to discussing relevant opportunities abroad.</p>
          <a className="text-link" href="/CV.pdf" target="_blank" rel="noreferrer">See my résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>

        <div className="experience-panel">
          <div className="panel-title"><BriefcaseBusiness size={17} aria-hidden="true" /><h3>Experience</h3></div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <span className="timeline-dot" aria-hidden="true" />
                <p className="timeline-role">{item.role}</p>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-detail">{item.detail}</p>
                {index < experience.length - 1 && <span className="timeline-line" aria-hidden="true" />}
              </article>
            ))}
          </div>
          <div className="education-row">
            <GraduationCap size={17} aria-hidden="true" />
            <div><strong>Information Systems</strong><span>Universidade Estácio de Sá · 2025</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
