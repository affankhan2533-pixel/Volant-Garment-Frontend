'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { productService } from '../../services/productService.js';
import ProductCard from '../common/ProductCard.jsx';
import SkeletonCard from '../ui/SkeletonCard.jsx';
import { staggerContainer, staggerItem, fadeInUp, lineGrow } from '../../animations/variants.js';

import { FEATURED_PRODUCTS } from '../../lib/staticProducts.js';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getFeatured()
      .then((res) => setProducts(res.data.products || []))
      .catch(() => setProducts(FEATURED_PRODUCTS)) // static fallback
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section-padding bg-theme">
      <div className="container-luxury">

        {/* ── Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
        >
          <div>
            {/* Animated gold line */}
            <motion.div
              variants={lineGrow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ height: '1px', background: '#C8A96B', width: '40px', marginBottom: '1rem' }}
            />
            <p className="label-text mb-3">Curated Selection</p>
            <h2 className="font-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Featured Pieces
            </h2>
          </div>
          <motion.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 transition-all duration-300 hover:gap-3"
              style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}
            >
              View All <ArrowRight size={13} />
            </Link>
          </motion.div>
        </motion.div>

        {/* ── Grid ── */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-3"
              >
                <div
                  className="aspect-[3/4] flex flex-col items-center justify-center"
                  style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}
                >
                  <span className="font-heading" style={{ fontSize: '2rem', color: 'var(--border-dark)', opacity: 0.5 }}>LS</span>
                  <span style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginTop: '0.5rem' }}>
                    Coming Soon
                  </span>
                </div>
                <div style={{ height: '12px', background: 'var(--bg-alt)', borderRadius: '2px', width: '70%' }} />
                <div style={{ height: '10px', background: 'var(--bg-alt)', borderRadius: '2px', width: '40%' }} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </motion.div>
        )}

        {/* ── Bottom CTA ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/collection">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 3rem',
                fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                fontFamily: 'var(--font-body)', fontWeight: 500,
                border: '1px solid var(--border-dark)',
                color: 'var(--fg)', background: 'transparent', cursor: 'pointer',
              }}
            >
              Shop the Full Collection <ArrowRight size={13} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
