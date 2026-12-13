import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Camera, Church, ImagePlus } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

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
    category: 'Personal product · Full-stack SaaS',
    summary: 'An offline-first finance app with React, Express, PostgreSQL and incremental sync.',
    contribution: 'Built local-first data flows, database-level encryption and row-level access controls.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'WatermelonDB', 'RLS'],
    screenshotFile: 'public/projects/tailcash.webp',
    href: 'https://tailcash.com.br',
    icon: Camera,
  },
  {
    number: '02',
    title: 'Glimpse',
    category: 'Personal product · Real-time photo sharing',
    summary: 'A photo platform with Next.js, PostgreSQL vector search, Cloudflare R2 and live updates.',
    contribution: 'Built direct-to-storage uploads, image processing and searchable event galleries.',
    technologies: ['Next.js', 'PostgreSQL', 'pgvector', 'Cloudflare R2', 'SSE'],
    screenshotFile: 'public/projects/glimpse.webp',
    icon: Camera,
  },
  {
    number: '03',
    title: 'IASD Esplanada portal',
    category: 'Volunteer project · Full-stack web',
    summary: 'A community portal with a headless CMS, event information and visitor request flows.',
    contribution: 'Built the public Next.js site and Sanity content workflows for the community team.',
    technologies: ['Next.js', 'Sanity CMS', 'TypeScript', 'Forms'],
    screenshotFile: 'public/projects/iasd-esplanada.webp',
    href: 'https://iasdesplanada.com.br',
    icon: Church,
  },
];

const ProjectPreview = ({ title, screenshotFile: file, icon: Icon }: Pick<Project, 'title' | 'screenshotFile' | 'icon'>) => {
  const [imageAvailable, setImageAvailable] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: previewRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const imagePath = `/${file.replace(/^public\//, '')}`;

  return (
    <div className="project-preview" ref={previewRef}>
      <div className="preview-window-bar" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
      {imageAvailable ? (
        <motion.img className="project-screenshot" style={{ y: reduceMotion ? 0 : imageY, scale: 1.08 }} src={imagePath} alt={`${title} interface`} onError={() => setImageAvailable(false)} />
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

const Projects = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section id="projects" className="section projects-section">
    <div className="content-shell">
      <ScrollReveal className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">Selected work <span>·</span> Full-stack</p>
          <h2>Products built across the stack.</h2>
        </div>
        <p className="section-intro">Interfaces, APIs and data systems designed as one product, from the first screen to the underlying workflows.</p>
      </ScrollReveal>

      <div className="project-list">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article className="project-card" key={project.number} initial={reduceMotion ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}>
              <ProjectPreview title={project.title} screenshotFile={project.screenshotFile} icon={project.icon} />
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
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default Projects;
