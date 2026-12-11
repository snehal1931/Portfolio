import { cn } from '../utils/cn';
import { motion, useReducedMotion } from 'framer-motion';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  as: Component = motion.button,
  ...props 
}) {
  const reduceMotion = useReducedMotion();
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none rounded-lg";
  
  const variants = {
    primary: "bg-primary text-background hover:bg-primary/90 shadow-lg shadow-primary/20",
    secondary: "bg-card text-text border border-border hover:bg-white/5 hover:border-primary/50",
    outline: "border-2 border-primary text-primary hover:bg-primary/10",
    ghost: "text-body hover:text-primary hover:bg-primary/10",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
    icon: "h-10 w-10",
  };

  return (
    <Component
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  );
}
