import { motion } from 'framer-motion';
import { aboutContent, siteMeta } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-border scroll-mt-24"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="About"
          title="Professional introduction"
          description="Focused on backend engineering and full-stack delivery for enterprise products."
        />
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            className="lg:col-span-3 space-y-5 text-text-muted text-lg leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </motion.div>
          <motion.aside
            className="lg:col-span-2 rounded-xl border border-border bg-surface p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 className="text-text-primary font-semibold mb-4">
              At a glance
            </h3>
            <ul className="space-y-3">
              {aboutContent.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-text-muted text-sm md:text-base"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-text-muted">
              Based in {siteMeta.location}
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}