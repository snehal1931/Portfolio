import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../utils/cn';

const nodes = [
  [20, 45], [20, 85], [20, 125],
  [92, 25], [92, 65], [92, 105], [92, 145],
  [164, 45], [164, 85], [164, 125],
  [236, 65], [236, 105]
];

const connections = [
  [20, 45, 92, 25], [20, 45, 92, 65], [20, 45, 92, 105],
  [20, 85, 92, 25], [20, 85, 92, 65], [20, 85, 92, 105], [20, 85, 92, 145],
  [20, 125, 92, 65], [20, 125, 92, 105], [20, 125, 92, 145],
  [92, 25, 164, 45], [92, 65, 164, 45], [92, 65, 164, 85],
  [92, 105, 164, 85], [92, 105, 164, 125], [92, 145, 164, 125],
  [164, 45, 236, 65], [164, 85, 236, 65], [164, 85, 236, 105],
  [164, 125, 236, 105]
];

export function NeuralNetwork({ className, animated = false }) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;

  return (
    <svg
      viewBox="0 0 256 170"
      fill="none"
      className={cn('text-secondary', className)}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="1">
        {connections.map(([x1, y1, x2, y2], index) => (
          <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      <g fill="currentColor">
        {nodes.map(([cx, cy], index) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3"
            initial={false}
            animate={shouldAnimate ? { opacity: [0.35, 1, 0.35], r: [3, 4, 3] } : { opacity: 0.8 }}
            transition={shouldAnimate ? { duration: 2.4, delay: index * 0.08, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
          />
        ))}
      </g>
    </svg>
  );
}
