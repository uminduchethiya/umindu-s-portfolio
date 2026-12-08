import { Github, Linkedin } from 'lucide-react';
import { siteMeta, navLinks } from '../data/portfolio';

const Footer = () => {
  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-bg-primary font-sans">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <button
              type="button"
              onClick={() => scrollTo('#hero')}
              className="text-text-primary font-bold text-lg hover:text-accent transition-colors"
            >
              {siteMeta.name}
            </button>
            <p className="text-text-muted text-sm mt-1">{siteMeta.title}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-4 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-3">
            <a
              href={siteMeta.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4">
        <p className="text-center text-text-muted text-xs md:text-sm">
          © {new Date().getFullYear()} {siteMeta.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;