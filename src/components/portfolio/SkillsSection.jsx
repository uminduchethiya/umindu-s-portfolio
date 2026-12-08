import { motion } from 'framer-motion';
import { exploringSkills, skillCategories } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-t border-border scroll-mt-24 bg-surface/40"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Skills"
          title="Technical expertise"
          description="Organized by practice area — production experience, not arbitrary proficiency meters."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="rounded-xl border border-border bg-surface p-5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <h3 className="text-text-primary font-semibold mb-3">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs md:text-sm text-text-muted px-2.5 py-1 rounded-md bg-bg-elevated border border-border"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.aside
          className="mt-10 rounded-xl border border-dashed border-accent/40 bg-accent/5 p-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-text-primary font-semibold mb-2">
            Currently exploring
          </h3>
          <p className="text-text-muted text-sm mb-4">
            Technologies I am actively learning — separate from production
            experience listed above.
          </p>
          <ul className="flex flex-wrap gap-2">
            {exploringSkills.map((skill) => (
              <li
                key={skill}
                className="text-sm text-accent px-3 py-1 rounded-full border border-accent/30"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}