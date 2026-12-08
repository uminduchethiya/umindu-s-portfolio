import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { siteMeta } from '../../data/portfolio';

/**
 * Distinctive hero portrait: offset frames, soft grid, gradient ring, grayscale → color on hover.
 */
export default function ProfilePortrait({ className = '' }) {
  const { name, profileImage } = siteMeta;

  return (
    <div className={`relative mx-auto w-fit max-w-[min(100%,22rem)] ${className}`}>
      <motion.div
        className="absolute -inset-6 sm:-inset-8 rounded-[2rem] border border-accent/20 profile-ring"
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      />
      <motion.div
        className="absolute -right-2 -top-2 w-24 h-24 border-t-2 border-r-2 border-accent/50 rounded-tr-3xl"
        aria-hidden
        initial={{ opacity: 0, x: 8, y: -8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      />
      <motion.div
        className="absolute -left-2 -bottom-2 w-24 h-24 border-b-2 border-l-2 border-accent/35 rounded-bl-3xl"
        aria-hidden
        initial={{ opacity: 0, x: -8, y: 8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      />

      <div
        className="absolute inset-0 -z-10 profile-grid opacity-60 rounded-[1.75rem]"
        aria-hidden
      />

      <div className="relative p-[3px] rounded-[1.75rem] bg-gradient-to-br from-accent via-accent/40 to-transparent">
        <div className="relative overflow-hidden rounded-[1.65rem] bg-bg-elevated aspect-[4/5] shadow-2xl shadow-black/40">
          <img
            src={profileImage}
            alt={`${name} — professional portrait`}
            className="profile-photo w-full h-full object-cover object-[center_18%] scale-[1.02]"
            width={352}
            height={440}
            loading="eager"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent pointer-events-none"
            aria-hidden
          />
        </div>
      </div>

      <motion.div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface/95 backdrop-blur-sm shadow-lg text-xs sm:text-sm font-medium text-text-primary"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        Software Engineer · Sri Lanka
      </motion.div>
    </div>
  );
}

ProfilePortrait.propTypes = {
  className: PropTypes.string,
};