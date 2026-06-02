'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { heroTextVariants, fadeIn } from '../../animations/variants.js';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const scrollDown = () => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });

  return (
    /* hero-fullscreen pulls back up behind navbar via CSS */
    <section ref={ref} className="hero-fullscreen relative h-screen min-h-[640px] overflow-hidden">

      {/* ── Background ── */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, #080808 0%, #161210 55%, #080808 100%)' }}
        />
        {/* Woven texture */}
        <div className="absolute inset-0" style={{
          opacity: 0.055,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='1' height='4' x='0' fill='%23C8A96B'/%3E%3Crect width='4' height='1' y='0' fill='%23C8A96B'/%3E%3C/svg%3E")`,
          backgroundSize: '4px 4px',
        }} />
        {/* Radial glow */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 65% 55% at 50% 38%, rgba(200,169,107,0.08) 0%, transparent 70%)',
        }} />
      </motion.div>

      {/* ── Vertical gold accent lines ── */}
      {['left-14', 'right-14'].map((pos, i) => (
        <motion.div
          key={pos}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 + i * 0.15 }}
          className={`absolute ${pos} top-0 bottom-0 w-px origin-top hidden xl:block`}
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(200,169,107,0.2), transparent)' }}
        />
      ))}

      {/* ── Content ── */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="w-8 h-px bg-[#C8A96B]" />
          <span style={{
            color: '#C8A96B',
            fontSize: '10px',
            letterSpacing: '0.45em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
          }}>
            New Collection — 2025
          </span>
          <span className="w-8 h-px bg-[#C8A96B]" />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
              color: '#F0EDE8',
              lineHeight: 1.0,
              fontWeight: 600,
              letterSpacing: '-0.01em',
            }}
          >
            Wear the
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.65 }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
              lineHeight: 1.0,
              fontWeight: 600,
              fontStyle: 'italic',
              letterSpacing: '-0.01em',
              background: 'linear-gradient(135deg, #D4B97A, #C8A96B, #A8893B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Silence
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
          style={{
            color: '#9A9790',
            fontSize: '0.9rem',
            maxWidth: '400px',
            lineHeight: 1.8,
            marginBottom: '3rem',
            fontFamily: 'var(--font-body)',
          }}
        >
          Premium luxury shirts crafted for those who speak through their presence.
          Timeless silhouettes. Uncompromising quality.
        </motion.p>

        {/* ── CTAs — both same size, consistent padding ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link href="/collection">
            <Button variant="gold" size="lg" className="min-w-[200px]">
              Explore Collection
            </Button>
          </Link>
          <Link href="/lookbook">
            <Button variant="outline-light" size="lg" className="min-w-[200px]">
              View Lookbook
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 bg-transparent border-none cursor-pointer"
        style={{ color: '#5C5A55' }}
        aria-label="Scroll down"
      >
        <span style={{ fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.button>
    </section>
  );
}
