export const FADE_UP = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } // Custom cubic-bezier for a smooth feel
};

export const STAGGER_CONTAINER = {
  animate: { transition: { staggerChildren: 0.08 } }
};