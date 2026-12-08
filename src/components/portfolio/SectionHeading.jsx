import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

export default function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <motion.header
      id={id}
      className="mb-12 md:mb-16 scroll-mt-24"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {eyebrow && (
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-text-muted text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.header>
  );
}

SectionHeading.propTypes = {
  id: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
};