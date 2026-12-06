/**
 * Mockora.ai — Shared Animation System
 * Strictly GPU-composited properties (opacity, transform) to avoid layout reflows.
 * Respects prefers-reduced-motion globally via <MotionConfig reducedMotion="user">.
 */
import type { Variants, Transition } from 'framer-motion';

// ─── Bezier Curves ───────────────────────────────────────────────────────────
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_EXPO = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1] as const;
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;

// ─── Standard Transitions ────────────────────────────────────────────────────
export const tFast: Transition = { duration: 0.2, ease: EASE_OUT_EXPO };
export const tNormal: Transition = { duration: 0.38, ease: EASE_OUT_EXPO };
export const tSlow: Transition = { duration: 0.6, ease: EASE_OUT_EXPO };
export const tSpring: Transition = { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 };
export const tSpringBounce: Transition = { type: 'spring', stiffness: 280, damping: 20, mass: 0.8 };

// ─── Route-Aware 3D Page Transitions ─────────────────────────────────────────
/** Default 3D depth elevation transition for general SaaS routes */
export const pageSlide3D: Variants = {
  initial: {
    opacity: 0,
    y: 22,
    scale: 0.982,
    rotateX: 2.2,
    z: -36,
    transformPerspective: 1200,
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    z: 0,
    transformPerspective: 1200,
    transition: { duration: 0.44, ease: EASE_OUT_EXPO },
    transitionEnd: { transform: 'none' },
  },
  exit: {
    opacity: 0,
    y: -14,
    scale: 0.99,
    rotateX: -1.6,
    z: -24,
    transformPerspective: 1200,
    transition: { duration: 0.22, ease: EASE_IN_EXPO },
  },
};

/** Auth routes — subtle 3D lateral depth flip */
export const pageAuthSlide: Variants = {
  initial: {
    opacity: 0,
    x: 34,
    scale: 0.97,
    rotateY: -4,
    z: -30,
    transformPerspective: 1200,
  },
  enter: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    z: 0,
    transformPerspective: 1200,
    transition: { duration: 0.42, ease: EASE_OUT_EXPO },
    transitionEnd: { transform: 'none' },
  },
  exit: {
    opacity: 0,
    x: -24,
    scale: 0.985,
    rotateY: 3,
    z: -20,
    transformPerspective: 1200,
    transition: { duration: 0.2, ease: EASE_IN_EXPO },
  },
};

/** Interview room — calm focus-in without distracting tilt exits */
export const pageInterviewFocus: Variants = {
  initial: {
    opacity: 0,
    scale: 0.985,
    z: -20,
    transformPerspective: 1200,
  },
  enter: {
    opacity: 1,
    scale: 1,
    z: 0,
    transformPerspective: 1200,
    transition: { duration: 0.46, ease: EASE_OUT_EXPO },
    transitionEnd: { transform: 'none' },
  },
  exit: {
    opacity: 0,
    scale: 0.992,
    transition: { duration: 0.2, ease: EASE_IN_EXPO },
  },
};

const AUTH_ROUTES = ['/login', '/signup', '/forgot-password', '/verify-otp', '/reset-password'];

export function getRouteTransition(pathname: string): Variants {
  if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
    return pageAuthSlide;
  }
  if (pathname.startsWith('/interview/room')) {
    return pageInterviewFocus;
  }
  return pageSlide3D;
}

// ─── Scroll-Triggered Section & Item Reveals ─────────────────────────────────
export const depthSection: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.988,
    rotateX: 1.5,
    transformPerspective: 1000,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transformPerspective: 1000,
    transition: tSlow,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: tSlow },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  show: { opacity: 1, y: 0, transition: tNormal },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: tNormal },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: tSlow },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: tSlow },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: tSpringBounce },
};

export const staggerContainer = (staggerDelay = 0.065, initialDelay = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: initialDelay,
    },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: EASE_OUT_EXPO },
  },
};

export const statCard: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: tSpring },
};

// ─── Dropdown & Modal Variants ───────────────────────────────────────────────
export const dropdownMenu: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.96, rotateX: -4, transformPerspective: 800 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transformPerspective: 800,
    transition: { duration: 0.22, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.97,
    transition: { duration: 0.14, ease: EASE_IN_EXPO },
  },
};

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const modalPanel3D: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.94,
    rotateX: 3,
    transformPerspective: 1000,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transformPerspective: 1000,
    transition: tSpring,
  },
  exit: {
    opacity: 0,
    y: 12,
    scale: 0.96,
    transition: { duration: 0.16, ease: EASE_IN_EXPO },
  },
};

// ─── Interview Question Transitions ──────────────────────────────────────────
export const questionSlide3D: Variants = {
  initial: {
    opacity: 0,
    y: 14,
    scale: 0.985,
    rotateX: 1.5,
    transformPerspective: 1000,
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transformPerspective: 1000,
    transition: { duration: 0.36, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.99,
    transition: { duration: 0.18, ease: EASE_IN_EXPO },
  },
};

// ─── Viewport Presets ────────────────────────────────────────────────────────
export const VP_ONCE = { once: true, amount: 0.15 } as const;
export const VP_TIGHT = { once: true, amount: 0.08 } as const;
