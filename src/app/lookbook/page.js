'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, fadeInUp } from '../../animations/variants.js';

/* ── Lookbook items using your actual shirt images ── */
const items = [
  { id: 1,  src: '/shirts/image copy 20.png',  title: 'The Oxford',      subtitle: 'Classic White',    large: true  },
  { id: 2,  src: '/shirts/image copy 21.png',  title: 'The Linen',       subtitle: 'Summer Ivory',     large: false },
  { id: 3,  src: '/shirts/image copy 22.png',  title: 'The Chambray',    subtitle: 'Washed Blue',      large: false },
  { id: 4,  src: '/shirts/image copy 23.png',  title: 'The Formal',      subtitle: 'Midnight Black',   large: true  },
  { id: 5,  src: '/shirts/image copy 24.png',  title: 'The Casual',      subtitle: 'Stone Grey',       large: false },
  { id: 6,  src: '/shirts/image copy 25.png',  title: 'The Limited',     subtitle: 'Gold Edition',     large: false },
  { id: 7,  src: '/shirts/image copy 26.png',  title: 'The Couture',     subtitle: 'Bespoke Cut',      large: true  },
  { id: 8,  src: '/shirts/image copy 27.png',  title: 'The Archive',     subtitle: 'Heritage Piece',   large: false },
  { id: 9,  src: '/shirts/image copy 27.png', title: 'The Signature', subtitle: 'SS 2025', large: false },
];

export default function LookbookPage() {
  return (
    <div className="min-h-screen" style={{ background: '#080808', color: '#F0EDE8' }}>

      {/* ── Hero ── */}
      <div style={{ padding: '7rem 0 5rem', textAlign: 'center', borderBottom: '1px solid #1E1E1E' }}>
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}
        >
          SS 2025
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="font-heading"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)', fontWeight: 600, marginBottom: '1.25rem', lineHeight: 1 }}
        >
          Lookbook
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ color: '#6B6860', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.7 }}
        >
          A visual journey through our Spring/Summer 2025 collection.
          Silence speaks volumes.
        </motion.p>
      </div>

      {/* ── Gallery grid ── */}
      <div className="container-luxury" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={staggerItem}
              className={`group relative overflow-hidden cursor-pointer ${item.large ? 'row-span-2' : ''}`}
              style={{ background: '#111' }}
            >
              {/* Actual shirt image */}
              <div style={{ position: 'relative', aspectRatio: item.large ? '3/5' : '3/4', overflow: 'hidden' }}>
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)' }}
                  className="group-hover:scale-105"
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 33vw"
                />

                {/* Dark overlay on hover */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0) 50%)',
                  opacity: 0, transition: 'opacity 0.4s ease',
                }}
                  className="group-hover:opacity-100"
                />

                {/* Text reveal on hover */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '1.5rem',
                  transform: 'translateY(8px)', opacity: 0,
                  transition: 'all 0.4s ease',
                }}
                  className="group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <p style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '0.25rem', fontFamily: 'var(--font-body)' }}>
                    {item.subtitle}
                  </p>
                  <p className="font-heading" style={{ fontSize: '1.25rem', color: '#F0EDE8', fontWeight: 600 }}>
                    {item.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Shop CTA ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '5rem' }}
        >
          <p style={{ fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
            Shop the Collection
          </p>
          <Link href="/collection">
            <motion.button
              whileHover={{ background: '#C8A96B', color: '#080808' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '1rem 3.5rem', fontSize: '12px', letterSpacing: '0.2em',
                textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600,
                background: '#F0EDE8', color: '#080808', border: 'none', cursor: 'pointer',
                transition: 'all 0.25s',
              }}
            >
              View All Pieces
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* ── Editorial quote ── */}
      <div style={{ borderTop: '1px solid #1E1E1E', padding: '5rem 0', background: '#0C0C0C' }}>
        <div className="container-luxury" style={{ maxWidth: '700px', textAlign: 'center' }}>
          <div className="divider-gold" />
          <blockquote className="font-heading" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', lineHeight: 1.65, fontStyle: 'italic', margin: '2rem 0', color: '#F0EDE8' }}>
            "The most powerful thing a man can wear is confidence.
            The second most powerful is a well-made shirt."
          </blockquote>
          <div className="divider-gold" />
          <p style={{ fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#6B6860', marginTop: '1.5rem', fontFamily: 'var(--font-body)' }}>
            — Volant Garment, SS 2025
          </p>
        </div>
      </div>
    </div>
  );
}
