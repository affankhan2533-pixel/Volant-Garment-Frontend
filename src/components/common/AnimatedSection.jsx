'use client';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../animations/variants.js';

/**
 * Wraps any section with a scroll-triggered fade-in-up animation.
 * Usage: <AnimatedSection> ... </AnimatedSection>
 */
export default function AnimatedSection({
  children,
  className = '',
  variants = fadeInUp,
  delay = 0,
  once = true,
  margin = '-80px',
}) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
