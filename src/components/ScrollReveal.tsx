import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = { children: ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right' };

const ScrollReveal = ({ children, className, delay = 0, direction = 'up' }: Props) => {
  const reduceMotion = useReducedMotion();
  const offset = direction === 'left' ? { x: -28, y: 0 } : direction === 'right' ? { x: 28, y: 0 } : { x: 0, y: 24 };

  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, ...offset }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.16, margin: '0px 0px -48px 0px' }} transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
};

export default ScrollReveal;
