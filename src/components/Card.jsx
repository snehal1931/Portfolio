import { cn } from '../utils/cn';
import { motion, useReducedMotion } from 'framer-motion';

export function Card({ className, children, hover = true, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8",
        className
      )}
      whileHover={hover && !reduceMotion ? { y: -8, transition: { duration: 0.2 } } : undefined}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
