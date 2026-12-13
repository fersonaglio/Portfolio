import { Database, FileCheck2, LifeBuoy, Workflow } from 'lucide-react';

const groups = [
  {
    title: 'Application support',
    description: 'Incident investigation and clear follow-through.',
    items: ['ERP systems', 'Application troubleshooting', 'User support', 'Technical documentation'],
    icon: LifeBuoy,
  },
  {
    title: 'Databases and SQL',
    description: 'Finding the data behind an application issue.',
    items: ['SQL', 'PostgreSQL', 'Firebird', 'Reports and data extracts'],
    icon: Database,
  },
  {
    title: 'Change and validation',
    description: 'Careful checks before and after a change.',
    items: ['Data validation', 'Updates and migrations', 'Log analysis', 'Issue reproduction'],
    icon: FileCheck2,
  },
  {
    title: 'Development projects',
    description: 'Hands-on work across the application and API layers.',
    items: ['JavaScript and TypeScript', 'Node.js and Express', 'React and Next.js', 'Sanity CMS'],
    icon: Workflow,
  },
];

const Skills = () => (
  <section id="skills" className="section skills-section">
    <div className="content-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">How I work</p>
          <h2>Tools for solving the whole issue.</h2>
        </div>
        <p className="section-intro">A practical mix of support, data investigation and development experience.</p>
      </div>
      <div className="skills-grid">
        {groups.map(({ title, description, items, icon: Icon }) => (
          <article className="skill-card" key={title}>
            <div className="skill-icon"><Icon size={19} aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
