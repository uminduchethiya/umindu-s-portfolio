import { useState, useEffect, useCallback } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { siteMeta, navLinks } from '../data/portfolio';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleNavClick = (href) => {
    closeMobileMenu();
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const updateActiveSection = useCallback(() => {
    const sections = navLinks.map((link) => link.href.replace('#', ''));
    let current = sections[0];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) {
        current = id;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [updateActiveSection]);

  return (
    <header>
      <nav
        className="bg-bg-primary/90 backdrop-blur-md border-b border-border font-sans fixed z-50 w-full"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 h-16 flex justify-between items-center">
          <button
            type="button"
            onClick={() => handleNavClick('#hero')}
            className="text-text-primary font-bold text-lg tracking-tight hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
          >
            {siteMeta.name.split(' ')[0]}
            <span className="text-accent">.</span>
          </button>

          <button
            type="button"
            className="text-2xl md:hidden text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded p-1"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'text-accent bg-accent/10'
                        : 'text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className={`${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity`}
          onClick={closeMobileMenu}
          aria-hidden={!isMobileMenuOpen}
        />

        <div
          id="mobile-menu"
          className={`fixed top-0 right-0 h-full w-[min(100%,280px)] bg-bg-primary border-l border-border z-50 md:hidden transform transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-5 flex flex-col gap-1 pt-20">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className={`text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-text-muted hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;