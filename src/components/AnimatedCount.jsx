import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValueEvent, useMotionValue, useReducedMotion } from 'framer-motion';

export function AnimatedCount({ value, suffix = '' }) {
  const ref = useRef(null);
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(count, 'change', (latest) => setDisplayValue(Math.round(latest)));

  useEffect(() => {
    if (!isInView) return undefined;
    if (reduceMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const controls = animate(count, value, { duration: 1.4, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, isInView, reduceMotion, value]);

  return <span ref={ref}>{displayValue}{suffix}</span>;
}
