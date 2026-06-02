'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeInLeft, fadeInRight, staggerContainer, countUp, lineGrow } from '../../animations/variants.js';

const stats = [
  { value: '100%', label: 'Natural Fabrics' },
  { value: 'Hand', label: 'Finished' },
  { value: '2-Year', label: 'Guarantee' },
];

export default function BrandBanner() {
  return (
    <section
      style={{ backgroundColor: '#080808', color: '#F0EDE8', overflow: 'hidden' }}
      className="section-padding"
    >
      <div className="container-luxury">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left ── */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {/* Animated gold line */}
            <motion.div
              variants={lineGrow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ height: '1px', background: '#C8A96B', width: '40px', marginBottom: '1.25rem' }}
            />

            <p className="label-text mb-4" style={{ color: '#C8A96B' }}>The Philosophy</p>

            <h2
              className="font-heading"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', lineHeight: 1.1, marginBottom: '1.75rem' }}
            >
              Crafted for the
              <br />
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, #D4B97A, #C8A96B, #A8893B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline-block',
                }}
              >
                Discerning Few
              </motion.span>
            </h2>

            <p style={{ color: '#9A9790', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '420px', fontSize: '0.9rem' }}>
              Every shirt begins as a conversation between fabric and form.
              We source only the finest Egyptian cotton, Italian linen, and
              Japanese chambray — materials that age with grace and tell a story.
            </p>

            {/* Stats with count-up animation */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ display: 'flex', gap: '2.5rem', marginBottom: '2.5rem' }}
            >
              {stats.map(({ value, label }) => (
                <motion.div key={label} variants={countUp}>
                  <p className="font-heading" style={{ fontSize: '1.75rem', color: '#C8A96B', lineHeight: 1 }}>{value}</p>
                  <p style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#5C5A55', marginTop: '0.4rem', fontFamily: 'var(--font-body)' }}>
                    {label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
              <Link
                href="/about"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#C8A96B', fontFamily: 'var(--font-body)', textDecoration: 'none',
                }}
              >
                Our Story <ArrowRight size={13} />
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right — visual blocks with hover effect ── */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}
          >
            {[
              { label: 'Egyptian Cotton', sub: '100% Natural', mt: '0', img: '/shirts/image copy 46.png' },
              { label: 'Italian Linen', sub: 'Summer Weight', mt: '2rem', img: '/shirts/image copy 45.png' },
            ].map(({ label, sub, mt, img }, i) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.02, borderColor: '#C8A96B' }}
                transition={{ duration: 0.3 }}
                style={{
                  aspectRatio: '3/4', position: 'relative', overflow: 'hidden',
                  border: '1px solid #222222', display: 'flex', flexDirection: 'column',
                  justifyContent: 'flex-end', padding: '1.25rem', marginTop: mt, cursor: 'default',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                }}
              >
                <Image src={img} alt={label} fill style={{ objectFit: 'cover', opacity: 0.85 }} unoptimized />
                {/* Dark gradient overlay for text readability */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)', zIndex: 0 }} />
                <div style={{ position: 'relative', zIndex: 1, background: 'rgba(0,0,0,0.55)', padding: '0.5rem 0.75rem', borderLeft: '2px solid #C8A96B' }}>
                  <span style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C8A96B', fontFamily: 'var(--font-body)', fontWeight: 700, display: 'block' }}>
                    {label}
                  </span>
                  <span style={{ display: 'block', fontSize: '12px', color: '#F0EDE8', marginTop: '0.2rem', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                    {sub}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
