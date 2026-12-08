import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

function ProjectCard({ project }) {
  return (
    <motion.article
      className={`flex flex-col h-full rounded-xl border border-border bg-surface overflow-hidden hover:border-accent/40 transition-colors ${project.featured ? 'lg:col-span-1' : ''}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
    >
      <div className="aspect-[16/10] bg-bg-elevated relative overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-elevated to-surface p-6"
            aria-hidden
          >
            <span className="text-text-muted text-center text-sm font-medium">
              {project.company}
            </span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wide bg-accent text-white px-2.5 py-1 rounded-md">
            Featured
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-accent text-xs font-semibold uppercase tracking-wide mb-1">
          {project.company}
        </p>
        <h3 className="text-lg font-bold text-text-primary leading-snug">
          {project.name}
        </h3>
        <p className="mt-2 text-text-muted text-sm leading-relaxed">
          {project.description}
        </p>
        <p className="mt-3 text-text-muted text-sm">
          <span className="text-text-primary font-medium">Role: </span>
          {project.role}
        </p>
        <ul className="mt-3 space-y-1.5 flex-1">
          {project.highlights.slice(0, 4).map((h) => (
            <li key={h} className="text-text-muted text-xs md:text-sm flex gap-2">
              <span className="text-accent" aria-hidden>
                •
              </span>
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 rounded-md bg-bg-elevated text-text-muted border border-border"
            >
              {tech}
            </span>
          ))}
        </div>
        {(project.link || project.secondaryLink) && (
          <div className="mt-4 flex flex-wrap gap-3 pt-2 border-t border-border">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
              >
                View project
                <ExternalLink size={14} aria-hidden />
              </a>
            )}
            {project.secondaryLink && (
              <a
                href={project.secondaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent font-medium"
              >
                {project.secondaryLink.label}
                <ExternalLink size={14} aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    featured: PropTypes.bool,
    image: PropTypes.string,
    company: PropTypes.string,
    name: PropTypes.string,
    description: PropTypes.string,
    role: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string),
    technologies: PropTypes.arrayOf(PropTypes.string),
    link: PropTypes.string,
    secondaryLink: PropTypes.shape({
      label: PropTypes.string,
      url: PropTypes.string,
    }),
  }).isRequired,
};

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-border scroll-mt-24"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Work"
          title="Featured projects"
          description="Commercial enterprise platforms first — academic and personal work where publicly shareable."
        />
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <h3 className="text-xl font-bold text-text-primary mb-6">
          Other professional & selected work
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {other.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}