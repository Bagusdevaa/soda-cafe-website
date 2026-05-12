'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import {
  fizzCharVariants,
  fizzContainerVariants,
  VIEWPORT_FIZZ,
} from '@/lib/animations';

interface FizzyTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3';
  wrapper?: (children: ReactNode) => ReactNode;
}

export function FizzyText({
  text,
  className,
  as = 'span',
}: FizzyTextProps) {
  const chars = text.split('');
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_FIZZ}
      variants={fizzContainerVariants}
    >
      {chars.map((c, i) => (
        <motion.span
          key={i}
          variants={fizzCharVariants}
          style={{ display: 'inline-block' }}
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </MotionTag>
  );
}
