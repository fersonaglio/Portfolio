import { Database, FileCheck2, Workflow } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const groups = [
  {
    title: 'Professional experience',
    description: 'ERP applications, data investigation and technical documentation.',
    items: ['SQL and structured queries', 'PostgreSQL and Firebird application environments', 'ERP diagnostics', 'Logs and technical reports', 'Data validation', 'Update and migration checks'],
    icon: Database,
  },
  {
    title: 'Personal software projects',
    description: 'Hands-on development, kept distinct from professional experience.',
    items: ['Node.js and Express', 'JavaScript and TypeScript', 'React', 'PostgreSQL', 'REST API routes', 'Incremental data sync', 'Stripe webhook signature validation', 'Real-time updates'],
    icon: Workflow,
  },
  {
    title: 'Development practices',
    description: 'Methods used in personal projects and application investigations.',
    items: ['SQL joins, aggregates, subqueries, CTEs and window functions', 'Git and version control', 'PostgreSQL migrations', 'Data integrity checks', 'Logs and debugging', 'Technical documentation'],
    icon: FileCheck2,
  },
];

const Skills = () => (
  <section id="skills" className="section skills-section">
    <div className="content-shell">
      <ScrollReveal className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">Technical focus</p>
          <h2>Backend software, backed by data experience.</h2>
        </div>
        <p className="section-intro">Professional ERP and SQL work sits alongside hands-on backend practice in personal software projects.</p>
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
