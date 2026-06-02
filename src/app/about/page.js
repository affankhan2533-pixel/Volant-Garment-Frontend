'use client';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, staggerContainer, staggerItem } from '../../animations/variants.js';

export default function AboutPage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero banner ── */}
      <div style={{ backgroundColor: '#0C0C0C', color: '#F0EDE8', padding: '6rem 0', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
          Est. 2020
        </p>
        <h1 className="font-heading" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', fontWeight: 300 }}>
          Our Story
        </h1>
      </div>

      {/* ── Philosophy quote ── */}
      <div style={{ padding: '5rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container-luxury" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <div className="divider-gold" />
          <blockquote
            className="font-heading"
            style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', lineHeight: 1.65, fontStyle: 'italic', margin: '2rem 0', color: 'var(--fg)' }}
          >
            "We believe a shirt is not merely clothing — it is a statement of character,
            a quiet declaration of who you are without saying a word."
          </blockquote>
          <div className="divider-gold" />
        </div>
      </div>

      {/* ── Story section ── */}
      <div className="section-padding">
        <div className="container-luxury">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p style={{ fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
                The Beginning
              </p>
              <h2 className="font-heading" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', marginBottom: '1.5rem' }}>
                Born from Obsession
              </h2>
              <p style={{ color: 'var(--fg-muted)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.9rem' }}>
                Volant Garment was founded by a group of designers and fabric enthusiasts who were
                tired of choosing between quality and style. We set out to create shirts that
                would last decades, not seasons.
              </p>
              <p style={{ color: 'var(--fg-muted)', lineHeight: 1.8, fontSize: '0.9rem' }}>
                Every piece begins with a conversation — between the designer and the fabric,
                between tradition and modernity, between restraint and expression.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{
                aspectRatio: '4/3',
                background: 'var(--bg-alt)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="font-heading" style={{ fontSize: '4rem', color: 'var(--border-dark)', opacity: 0.4 }}>LS</span>
            </motion.div>
          </div>

          {/* ── Values ── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <p style={{ fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '0.75rem', fontFamily: 'var(--font-body)' }}>
                What We Stand For
              </p>
              <h2 className="font-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Our Values
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-12"
            >
              {[
                { title: 'Craftsmanship', desc: 'Every stitch is placed with intention. Our master tailors bring decades of experience to each piece.' },
                { title: 'Sustainability', desc: 'We source responsibly, produce mindfully, and design for longevity — not fast fashion cycles.' },
                { title: 'Timelessness', desc: 'We reject trends. Our designs are built to be worn for years, growing more personal with each wear.' },
              ].map(({ title, desc }) => (
                <motion.div key={title} variants={staggerItem} style={{ textAlign: 'center' }}>
                  <div className="divider-gold" style={{ margin: '0 auto 1.5rem' }} />
                  <h3 className="font-heading" style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--fg-muted)', lineHeight: 1.75 }}>{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
