/**
 * Reusable Framer Motion animation variants
 * Luxury-grade easing throughout
 */

const ease = [0.25, 0.46, 0.45, 0.94];

export const fadeInUp = {
  hidden:  { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export const fadeInDown = {
  hidden:  { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const fadeInLeft = {
  hidden:  { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

export const fadeInRight = {
  hidden:  { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } },
};

export const scaleInFast = {
  hidden:  { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease } },
};

/* Stagger parent */
export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};

export const staggerContainerFast = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* Stagger child */
export const staggerItem = {
  hidden:  { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export const staggerItemLeft = {
  hidden:  { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

/* Hero headline — clip reveal */
export const heroTextVariants = {
  hidden:  { opacity: 0, y: 80, skewY: 4 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 1.1, ease } },
};

/* Drawer slide-in from right */
export const drawerVariants = {
  hidden:  { x: '100%' },
  visible: { x: 0, transition: { type: 'spring', damping: 28, stiffness: 260 } },
  exit:    { x: '100%', transition: { duration: 0.28, ease: 'easeIn' } },
};

/* Overlay fade */
export const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
};

/* Slide up from bottom (modal / toast) */
export const slideUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  exit:    { opacity: 0, y: 20, transition: { duration: 0.25 } },
};

/* Page transition */
export const pageVariants = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.3 } },
};

/* Line draw (for gold dividers) */
export const lineGrow = {
  hidden:  { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease } },
};

/* Number counter reveal */
export const countUp = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease, type: 'spring', bounce: 0.3 } },
};
