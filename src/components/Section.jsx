import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../utils/cn';

export function Section({ id, className, children, title, description }) {
  const reduceMotion = useReducedMotion();
  const titleId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title ? description : undefined}
      className={cn("scroll-mt-24 py-24 px-6 md:px-12 max-w-[1440px] mx-auto", className)}
    >
      {(title || description) && (
        <motion.div 
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-secondary sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-secondary to-primary" />
            <span>Neural index / {id?.replaceAll('-', ' ') || 'overview'}</span>
          </div>
          {title && (
            <h2 id={titleId} className="mb-4 font-heading text-3xl font-bold text-text md:text-5xl">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-body text-lg max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      )}
      {children}
    </section>
  );
}
