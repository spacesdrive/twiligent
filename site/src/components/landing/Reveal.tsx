import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export interface RevealProps {
  delay?: number;
  className?: string;
  children: ReactNode;
}

// a block rises 14 px out of a 2 px blur the first time a quarter of it is on screen, the reference's scroll entrance;
// the MotionConfig around the page drops the rise under reduced motion or the pause control and keeps the fade
export function Reveal({ delay = 0, className, children }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, filter: 'blur(2px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
