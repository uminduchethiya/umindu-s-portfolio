import { motion } from 'framer-motion';
import { Github, Linkedin, Download, FolderKanban, Mail } from 'lucide-react';
import { siteMeta } from '../../data/portfolio';
import ProfilePortrait from './ProfilePortrait';

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function PortfolioHero() {
  const { name, title, tagline, linkedin, github, cvPath } = siteMeta;

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center scroll-mt-20 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.12),_transparent_55%)]"
        aria-hidden
      />
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            className="order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-medium mb-4 text-sm md:text-base">
              {title}
            </p>
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight"
            >
              {name}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
              {tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href={cvPath}
                download
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-3 rounded-lg font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Download size={18} aria-hidden />
                Download CV
              </a>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 border border-border hover:border-accent/60 text-text-primary px-5 py-3 rounded-lg font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FolderKanban size={18} aria-hidden />
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 border border-border hover:border-accent/60 text-text-primary px-5 py-3 rounded-lg font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Mail size={18} aria-hidden />
                Contact Me
              </button>
            </div>

            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end pb-6 lg:pb-0 group/portrait"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <ProfilePortrait className="sm:translate-x-2 lg:translate-x-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}