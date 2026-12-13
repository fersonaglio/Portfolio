import { Database, FileCheck2, LifeBuoy, Workflow } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const groups = [
  {
    title: 'Frontend engineering',
    description: 'Product interfaces that stay fast and usable.',
    items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Framer Motion'],
    icon: Workflow,
  },
  {
    title: 'Backend and APIs',
    description: 'Services and integrations behind the product.',
    items: ['Node.js', 'Express', 'REST APIs', 'WebSockets', 'SSE'],
    icon: LifeBuoy,
  },
  {
    title: 'Databases and security',
    description: 'Data design, integrity and safer access.',
    items: ['PostgreSQL', 'SQL Server', 'Firebird', 'RLS', 'pgcrypto'],
    icon: Database,
  },
  {
    title: 'Delivery and operations',
    description: 'Building, shipping and supporting real systems.',
    items: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux', 'ERP integrations'],
    icon: FileCheck2,
  },
];

const Skills = () => (
  <section id="skills" className="section skills-section">
    <div className="content-shell">
      <ScrollReveal className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">How I work</p>
          <h2>Frontend, backend and the data in between.</h2>
        </div>
        <p className="section-intro">A backend-heavy full-stack toolkit shaped by hands-on product development and production data work.</p>
      </ScrollReveal>
      <div className="skills-grid">
        {groups.map(({ title, description, items, icon: Icon }, index) => (
          <ScrollReveal className="skill-reveal" delay={index * 0.08} key={title}>
          <article className="skill-card">
            <div className="skill-icon"><Icon size={19} aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
