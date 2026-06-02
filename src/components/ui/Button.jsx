'use client';
import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils.js';

/**
 * Luxury Button — consistent sizing across all variants
 */
const Button = forwardRef(function Button(
  { children, variant = 'gold', size = 'md', className, loading, disabled, type = 'button', onClick, ...props },
  ref
) {
  const base = [
    'inline-flex items-center justify-center gap-2',
    'font-body font-medium tracking-[0.15em] uppercase',
    'transition-all duration-300 cursor-pointer',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'select-none whitespace-nowrap border',
  ].join(' ');

  const variants = {
    gold:    'bg-[#C8A96B] text-[#080808] border-[#C8A96B] hover:bg-[#A8893B] hover:border-[#A8893B]',
    black:   'bg-[#0A0A0A] text-[#F0EDE8] border-[#0A0A0A] hover:bg-[#222] hover:border-[#222] dark:bg-[#F0EDE8] dark:text-[#0A0A0A] dark:border-[#F0EDE8] dark:hover:bg-[#D4D0C8]',
    outline: 'bg-transparent border-current hover:bg-[#0A0A0A] hover:text-[#F0EDE8] hover:border-[#0A0A0A] dark:hover:bg-[#F0EDE8] dark:hover:text-[#0A0A0A]',
    'outline-light': 'bg-transparent text-[#F0EDE8] border-[rgba(240,237,232,0.4)] hover:bg-[#F0EDE8] hover:text-[#0A0A0A] hover:border-[#F0EDE8]',
    ghost:   'bg-transparent border-transparent hover:bg-[#0A0A0A]/5 dark:hover:bg-white/5',
    danger:  'bg-red-600 text-white border-red-600 hover:bg-red-700 hover:border-red-700',
  };

  /* All sizes use the same height/padding formula — only font size changes */
  const sizes = {
    sm: 'text-[10px] px-6 py-3 h-10',
    md: 'text-[11px] px-8 py-3.5 h-12',
    lg: 'text-[11px] px-10 py-4 h-13',
    xl: 'text-[12px] px-14 py-5 h-14',
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      whileHover={{ scale: disabled || loading ? 1 : 1.015 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.985 }}
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin flex-shrink-0" />
          <span>Loading…</span>
        </>
      ) : (
        children
      )}
    </motion.button>
  );
});

export default Button;
