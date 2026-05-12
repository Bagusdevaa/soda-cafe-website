'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { revealDelayed, VIEWPORT_ONCE } from '@/lib/animations';

interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'header' | 'figure';
}

export function ScrollReveal({
  delay = 0,
  as = 'div',
  children,
  ...rest
}: ScrollRevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_ONCE}
      variants={revealDelayed(delay)}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
