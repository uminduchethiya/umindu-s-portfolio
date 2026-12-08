import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { siteMeta } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name || 'visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${siteMeta.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-border scroll-mt-24 bg-surface/40"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Open to software engineering roles and professional collaborations. Based in Sri Lanka, available for local and international opportunities."
        />
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a
              href={`mailto:${siteMeta.email}`}
              className="flex items-start gap-4 p-4 rounded-xl border border-border bg-surface hover:border-accent/40 transition-colors group"
            >
              <Mail className="text-accent mt-0.5 shrink-0" size={22} aria-hidden />
              <div>
                <p className="text-sm text-text-muted">Email</p>
                <p className="text-text-primary font-medium group-hover:text-accent transition-colors">
                  {siteMeta.email}
                </p>
              </div>
            </a>
            <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-surface">
              <MapPin className="text-accent mt-0.5 shrink-0" size={22} aria-hidden />
              <div>
                <p className="text-sm text-text-muted">Location</p>
                <p className="text-text-primary font-medium">
                  {siteMeta.location}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href={siteMeta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border border-border hover:border-accent/50 text-text-muted hover:text-accent transition-colors"
              >
                <Linkedin size={20} aria-hidden />
                LinkedIn
              </a>
              <a
                href={siteMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border border-border hover:border-accent/50 text-text-muted hover:text-accent transition-colors"
              >
                <Github size={20} aria-hidden />
                GitHub
              </a>
            </div>
            <a
              href={siteMeta.cvPath}
              download
              className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium"
            >
              <Download size={18} aria-hidden />
              Download CV (PDF)
            </a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-surface p-6 space-y-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-text-primary mb-1.5">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder:text-text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder:text-text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-text-primary mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary placeholder:text-text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y min-h-[120px]"
                placeholder="How can I help?"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-white font-medium px-6 py-3 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Send message
            </button>
            <p className="text-text-muted text-xs">
              Submitting opens your email client with a pre-filled message to{' '}
              {siteMeta.email}.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}