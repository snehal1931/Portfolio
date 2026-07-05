import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export function Section({ id, className, children, title, description }) {
  return (
    <section id={id} className={cn("py-24 px-6 md:px-12 max-w-[1440px] mx-auto", className)}>
      {(title || description) && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          {title && (
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-text mb-4">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-muted text-lg max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      )}
      {children}
    </section>
  );
}
