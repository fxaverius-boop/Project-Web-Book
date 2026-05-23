import type { Variants, Transition } from "framer-motion";

export const EASE_OUT: Transition["ease"] = [0.22, 1, 0.36, 1];

export const SLIDE_TRANSITION: Transition = {
  duration: 0.8,
  ease: EASE_OUT,
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const drawLine: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1 },
};

export function stagger(delayMs: number): Transition {
  return {
    duration: 0.6,
    ease: EASE_OUT,
    delay: delayMs / 1000,
  };
}

export function revealAt(delayMs: number): {
  variants: Variants;
  initial: string;
  animate: string;
  transition: Transition;
} {
  return {
    variants: fadeInUp,
    initial: "hidden",
    animate: "visible",
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      delay: delayMs / 1000,
    },
  };
}

export function fadeAt(delayMs: number): {
  variants: Variants;
  initial: string;
  animate: string;
  transition: Transition;
} {
  return {
    variants: fadeIn,
    initial: "hidden",
    animate: "visible",
    transition: {
      duration: 0.5,
      ease: EASE_OUT,
      delay: delayMs / 1000,
    },
  };
}
