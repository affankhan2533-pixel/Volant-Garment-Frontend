'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import StarRating from '../ui/StarRating.jsx';
import { fadeInUp, lineGrow } from '../../animations/variants.js';

const testimonials = [
  {
    id: 1,
    name: 'Arjun Mehta',
    title: 'Creative Director, Mumbai',
    rating: 5,
    text: 'The Oxford shirt I ordered exceeded every expectation. The fabric drapes perfectly and the attention to detail in the stitching is remarkable. This is what luxury truly means.',
  },
  {
    id: 2,
    name: 'Rahul Sharma',
    title: 'Entrepreneur, Delhi',
    rating: 5,
    text: "I've worn shirts from every major luxury brand. Volant Garment stands apart — the fit is architectural, the fabric breathes beautifully, and the craftsmanship is evident in every seam.",
  },
  {
    id: 3,
    name: 'Vikram Nair',
    title: 'Architect, Bangalore',
    rating: 5,
    text: 'Three years in and my first purchase still looks impeccable. The quality is genuinely timeless. Worth every rupee and then some.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter:  (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit:   (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.35 } }),
  };

  return (
    <section className="section-padding bg-theme-alt">
      <div className="container-luxury">

        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <motion.div
            variants={lineGrow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ height: '1px', background: '#C8A96B', width: '40px', margin: '0 auto 1rem' }}
          />
          <p className="label-text mb-3">Client Stories</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Worn &amp; Loved
          </h2>
        </motion.div>

        {/* Testimonial slider */}
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div style={{ overflow: 'hidden', position: 'relative', minHeight: '220px' }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{ textAlign: 'center', padding: '0 1rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <StarRating rating={testimonials[current].rating} size={17} />
                </div>

                <blockquote
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)',
                    lineHeight: 1.65, fontStyle: 'italic',
                    color: 'var(--fg)', marginBottom: '2rem',
                  }}
                >
                  "{testimonials[current].text}"
                </blockquote>

                <div className="divider-gold" />

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{ fontWeight: 500, fontSize: '0.875rem', marginTop: '1.25rem', color: 'var(--fg)' }}
                >
                  {testimonials[current].name}
                </motion.p>
                <p style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginTop: '0.3rem', fontFamily: 'var(--font-body)' }}>
                  {testimonials[current].title}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginTop: '3rem' }}>
            <motion.button
              whileHover={{ scale: 1.1, borderColor: '#C8A96B', color: '#C8A96B' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => go(-1)}
              aria-label="Previous"
              style={{
                width: '40px', height: '40px', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', color: 'var(--fg)', cursor: 'pointer',
                transition: 'border-color 0.2s, color 0.2s',
              }}
            >
              <ChevronLeft size={15} />
            </motion.button>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  animate={{ width: i === current ? '32px' : '16px', background: i === current ? '#C8A96B' : 'var(--border)' }}
                  transition={{ duration: 0.3 }}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{ height: '1px', border: 'none', cursor: 'pointer', padding: 0 }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1, borderColor: '#C8A96B', color: '#C8A96B' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => go(1)}
              aria-label="Next"
              style={{
                width: '40px', height: '40px', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', color: 'var(--fg)', cursor: 'pointer',
                transition: 'border-color 0.2s, color 0.2s',
              }}
            >
              <ChevronRight size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
