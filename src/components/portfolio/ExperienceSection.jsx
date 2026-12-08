import { motion } from 'framer-motion';
import { experience } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-border scroll-mt-24 bg-surface/40"
      aria-labelledby="experience-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Experience"
          title="Professional experience"
          description="Commercial roles delivering enterprise platforms, APIs and integrated systems."
        />
        <ol className="relative max-w-3xl space-y-10">
          <span
            className="absolute left-[11px] top-2 bottom-2 w-px bg-border"
            aria-hidden
          />
          {experience.map((item, index) => (
            <motion.li
              key={`${item.company}-${item.role}-${item.period}`}
              className="relative pl-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <span
                className="absolute left-0 top-1.5 h-[22px] w-[22px] rounded-full border-2 border-accent bg-bg-primary z-10"
                aria-hidden
              />
              <div className="rounded-xl border border-border bg-surface p-5 md:p-6">
                <p className="text-accent text-sm font-semibold">{item.period}</p>
                <h3 className="text-xl font-bold text-text-primary mt-1">
                  {item.role}
                </h3>
                <p className="text-text-muted font-medium mb-3">{item.company}</p>
                <p className="text-text-muted text-sm md:text-base mb-4">
                  {item.summary}
                </p>
                <ul className="space-y-2">
                  {item.responsibilities.map((line) => (
                    <li
                      key={line.slice(0, 50)}
                      className="text-text-muted text-sm leading-relaxed flex gap-2"
                    >
                      <span className="text-accent shrink-0" aria-hidden>
                        ›
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}