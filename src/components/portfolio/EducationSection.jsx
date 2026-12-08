import { motion } from 'framer-motion';
import { education } from '../../data/portfolio';
import SectionHeading from './SectionHeading';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 border-t border-border scroll-mt-24"
      aria-labelledby="education-heading"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading
          eyebrow="Education"
          title="Qualifications"
          description="Academic foundation supporting commercial software engineering practice."
        />
        <ul className="space-y-4">
          {education.map((item, index) => (
            <motion.li
              key={item.qualification}
              className="rounded-xl border border-border bg-surface p-5 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <div>
                <h3 className="font-semibold text-text-primary">
                  {item.qualification}
                </h3>
                <p className="text-text-muted text-sm mt-1">{item.institution}</p>
              </div>
              {item.period && (
                <p className="text-accent text-sm font-medium shrink-0">
                  {item.period}
                </p>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}