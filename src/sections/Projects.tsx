import { useState } from 'react';
import { ArrowUpRight, Camera, Church, ImagePlus } from 'lucide-react';

type Project = {
  number: string;
  title: string;
  category: string;
  summary: string;
  contribution: string;
  technologies: string[];
  screenshotFile: string;
  href?: string;
  icon: typeof Camera;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'TailCash',
    category: 'Personal finance · Full-stack',
    summary: 'A personal finance app with an Express API, PostgreSQL and incremental data sync.',
    contribution: 'Built the application and data flows, including offline-first sync and safeguards for sensitive fields.',
    technologies: ['PostgreSQL', 'Express', 'React', 'SQL'],
    screenshotFile: 'public/projects/tailcash.webp',
    href: 'https://tailcash.com.br',
    icon: Camera,
  },
  {
    number: '02',
    title: 'Glimpse',
    category: 'Personal project · Photo sharing',
    summary: 'A photo-sharing application with PostgreSQL migrations, Express routes and real-time events.',
    contribution: 'Built application routes and data changes that support sharing photos and keeping the experience in sync.',
    technologies: ['PostgreSQL', 'Express', 'Migrations', 'Events'],
    screenshotFile: 'public/projects/glimpse.webp',
    icon: Camera,
  },
  {
    number: '03',
    title: 'IASD Esplanada portal',
    category: 'Volunteer project · Community website',
    summary: 'A church website with a content-management system, community information and request forms.',
    contribution: 'Built a public-facing site and content workflows so the team can update services, events and notices.',
    technologies: ['Next.js', 'Sanity CMS', 'TypeScript', 'Forms'],
    screenshotFile: 'public/projects/iasd-esplanada.webp',
    href: 'https://iasdesplanada.com.br',
    icon: Church,
  },
];

const ProjectPreview = ({ title, file, icon: Icon }: Pick<Project, 'title' | 'screenshotFile' | 'icon'>) => {
  const [imageAvailable, setImageAvailable] = useState(true);
  const imagePath = `/${file.replace(/^public\//, '')}`;

  return (
    <div className="project-preview">
      <div className="preview-window-bar" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
      {imageAvailable ? (
        <img className="project-screenshot" src={imagePath} alt={`${title} interface`} onError={() => setImageAvailable(false)} />
      ) : (
        <div className="preview-empty" role="img" aria-label={`Add a genuine screenshot of ${title} at ${file}`}>
          <span className="preview-icon"><Icon size={20} /></span>
          <ImagePlus size={24} aria-hidden="true" />
          <span>Real project screenshot</span>
          <small>{file}</small>
        </div>
      )}
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="section projects-section">
    <div className="content-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">Selected work <span>·</span> 2024—2026</p>
          <h2>Projects with a purpose.</h2>
        </div>
        <p className="section-intro">A small selection that shows how I work with applications, data and the people who use them.</p>
      </div>

      <div className="project-list">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <article className="project-card" key={project.number}>
              <ProjectPreview title={project.title} file={project.screenshotFile} icon={project.icon} />
              <div className="project-content">
                <div className="project-meta"><span>{project.number}</span><span>{project.category}</span></div>
                <div className="project-title-row"><h3>{project.title}</h3><Icon size={19} aria-hidden="true" /></div>
                <p className="project-summary">{project.summary}</p>
                <p className="project-contribution">{project.contribution}</p>
                <div className="tag-list" aria-label="Technologies">
                  {project.technologies.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}
                </div>
                {project.href && (
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                    Visit project <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
