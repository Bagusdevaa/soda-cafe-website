import type { Variants } from 'framer-motion';

export const EASE_SMOOTH: [number, number, number, number] = [0.25, 0.1, 0, 1];

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_SMOOTH },
  },
};

export const revealDelayed = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_SMOOTH, delay },
  },
});

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE_SMOOTH } },
};

export const fizzCharVariants: Variants = {
  hidden: { y: '60%', opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_SMOOTH },
  },
};

export const fizzContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
};

export const rotatingWordTransition = {
  duration: 0.7,
  ease: EASE_SMOOTH,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.18 } as const;
export const VIEWPORT_FIZZ = { once: true, amount: 0.4 } as const;
