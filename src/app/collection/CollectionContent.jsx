'use client';
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { productService } from '../../services/productService.js';
import ProductCard from '../../components/common/ProductCard.jsx';
import { SkeletonGrid } from '../../components/ui/SkeletonCard.jsx';
import { staggerContainer } from '../../animations/variants.js';

const CATEGORIES = [
  { value: 'casual',          label: 'Casual' },
  { value: 'formal',          label: 'Formal' },
  { value: 'luxury',          label: 'Luxury' },
  { value: 'limited-edition', label: 'Limited Edition' },
  { value: 'streetwear',      label: 'Streetwear' },
  { value: 'classic',         label: 'Classic' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const SORT_OPTIONS = [
  { label: 'Curated Order',          value: 'createdAt' },
  { label: 'Newest First',           value: '-createdAt' },
  { label: 'Price: Low to High',     value: 'price' },
  { label: 'Price: High to Low',     value: '-price' },
  { label: 'Best Rated',             value: '-ratings' },
];

const PRICE_RANGES = [
  { label: 'Under ₹3,000',        min: '',    max: '3000' },
  { label: '₹3,000 – ₹6,000',    min: '3000', max: '6000' },
  { label: '₹6,000 – ₹10,000',   min: '6000', max: '10000' },
  { label: 'Above ₹10,000',       min: '10000', max: '' },
];

import { STATIC_PRODUCTS } from '../../lib/staticProducts.js';

export default function CollectionContent() {
  const searchParams = useSearchParams();

  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage]             = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortOpen, setSortOpen]     = useState(false);

  const [filters, setFilters] = useState({
    category:  searchParams.get('category') || '',
    size:      '',
    sort:      'createdAt',
    keyword:   searchParams.get('keyword') || '',
    minPrice:  '',
    maxPrice:  '',
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const params = {
        page, limit: 12, sort: filters.sort,
        ...(filters.category && { category: filters.category }),
        ...(filters.keyword  && { keyword:  filters.keyword  }),
        ...(filters.minPrice && { 'price[gte]': filters.minPrice }),
        ...(filters.maxPrice && { 'price[lte]': filters.maxPrice }),
      };
      const res = await productService.getAll(params);
      setProducts(res.data.products || []);
      setTotalCount(res.data.totalCount || 0);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      // Backend unavailable — use static fallback so images always show
      let filtered = [...STATIC_PRODUCTS];
      if (filters.category) filtered = filtered.filter(p => p.category === filters.category);
      if (filters.keyword)  filtered = filtered.filter(p => p.name.toLowerCase().includes(filters.keyword.toLowerCase()));
      if (filters.minPrice) filtered = filtered.filter(p => p.price >= Number(filters.minPrice));
        if (filters.maxPrice) filtered = filtered.filter(p => p.price <= Number(filters.maxPrice));
        const start = (page - 1) * 12;
        setProducts(filtered.slice(start, start + 12));
        setTotalCount(filtered.length);
        setTotalPages(Math.ceil(filtered.length / 12));
      }
      finally { setLoading(false); }
    }, [filters, page]);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    const toggle = (key, value) => {
      setFilters(p => ({ ...p, [key]: p[key] === value ? '' : value }));
      setPage(1);
    };

  const setPriceRange = (range) => {
    setFilters(p => ({
      ...p,
      minPrice: p.minPrice === range.min && p.maxPrice === range.max ? '' : range.min,
      maxPrice: p.minPrice === range.min && p.maxPrice === range.max ? '' : range.max,
    }));
    setPage(1);
  };

  const clearAll = () => {
    setFilters({ category: '', size: '', sort: '-createdAt', keyword: '', minPrice: '', maxPrice: '' });
    setPage(1);
  };

  const activeCount = [filters.category, filters.size, filters.minPrice || filters.maxPrice]
    .filter(Boolean).length;

  const currentSort = SORT_OPTIONS.find(o => o.value === filters.sort)?.label || 'Newest First';

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>

      {/* ── Page header ── */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
        <div className="container-luxury" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
          <p className="label-text mb-2">Our Range</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <h1 className="font-heading" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              The Collection
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>
              {loading ? '—' : totalCount} pieces
            </p>
          </div>
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-alt)', position: 'sticky', top: '72px', zIndex: 20 }}>
        <div className="container-luxury" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px', gap: '1rem' }}>

          {/* Filter trigger */}
          <button
            onClick={() => setDrawerOpen(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
              fontFamily: 'var(--font-body)', fontWeight: 500,
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--fg)', transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#C8A96B'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--fg)'}
          >
            <SlidersHorizontal size={14} />
            Refine
            {activeCount > 0 && (
              <span style={{
                width: '18px', height: '18px', background: '#C8A96B', color: '#080808',
                fontSize: '9px', fontWeight: 700, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {activeCount}
              </span>
            )}
          </button>

          {/* Active filter pills */}
          <div style={{ display: 'flex', gap: '0.5rem', flex: 1, overflowX: 'auto', padding: '0 0.5rem' }}>
            {filters.category && (
              <FilterPill label={CATEGORIES.find(c => c.value === filters.category)?.label} onRemove={() => toggle('category', filters.category)} />
            )}
            {filters.size && (
              <FilterPill label={`Size ${filters.size}`} onRemove={() => toggle('size', filters.size)} />
            )}
            {(filters.minPrice || filters.maxPrice) && (
              <FilterPill
                label={PRICE_RANGES.find(r => r.min === filters.minPrice && r.max === filters.maxPrice)?.label || 'Custom Price'}
                onRemove={() => setFilters(p => ({ ...p, minPrice: '', maxPrice: '' }))}
              />
            )}
            {activeCount > 1 && (
              <button onClick={clearAll}
                style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--fg-subtle)', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', whiteSpace: 'nowrap', padding: '0 0.25rem' }}>
                Clear all
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <button
              onClick={() => setSortOpen(!sortOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase',
                fontFamily: 'var(--font-body)', fontWeight: 500,
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--fg-muted)', whiteSpace: 'nowrap',
              }}
            >
              {currentSort}
              {sortOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>

            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 12px)',
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    minWidth: '200px', zIndex: 50,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                  }}
                >
                  {SORT_OPTIONS.map(opt => (
                    <button key={opt.value}
                      onClick={() => { setFilters(p => ({ ...p, sort: opt.value })); setSortOpen(false); setPage(1); }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        width: '100%', padding: '0.875rem 1.25rem',
                        fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase',
                        fontFamily: 'var(--font-body)', fontWeight: 500,
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        color: filters.sort === opt.value ? '#C8A96B' : 'var(--fg)',
                        borderBottom: '1px solid var(--border)',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-alt)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {opt.label}
                      {filters.sort === opt.value && <Check size={12} style={{ color: '#C8A96B' }} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Filter drawer (slide from left) ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 40, backdropFilter: 'blur(4px)' }}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              style={{
                position: 'fixed', top: 0, left: 0, bottom: 0,
                width: '340px', maxWidth: '90vw',
                background: 'var(--bg)', zIndex: 50,
                display: 'flex', flexDirection: 'column',
                boxShadow: '4px 0 40px rgba(0,0,0,0.15)',
              }}
            >
              {/* Drawer header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <p className="label-text mb-0.5">Refine</p>
                  <h3 className="font-heading" style={{ fontSize: '1.5rem' }}>Filter</h3>
                </div>
                <button onClick={() => setDrawerOpen(false)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--fg-muted)', padding: '4px' }}>
                  <X size={20} />
                </button>
              </div>

              {/* Drawer body */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>

                {/* Category */}
                <FilterSection title="Category">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {CATEGORIES.map(cat => (
                      <button key={cat.value}
                        onClick={() => toggle('category', cat.value)}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          padding: '0.75rem 0',
                          borderBottom: '1px solid var(--border)',
                          background: 'transparent', border: 'none',
                          borderBottom: '1px solid var(--border)',
                          cursor: 'pointer',
                          color: filters.category === cat.value ? '#C8A96B' : 'var(--fg)',
                          fontSize: '0.875rem', fontFamily: 'var(--font-body)',
                          transition: 'color 0.2s',
                        }}
                      >
                        <span>{cat.label}</span>
                        {filters.category === cat.value && (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <Check size={14} style={{ color: '#C8A96B' }} />
                          </motion.span>
                        )}
                      </button>
                    ))}
                  </div>
                </FilterSection>

                {/* Size */}
                <FilterSection title="Size">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {SIZES.map(size => (
                      <button key={size}
                        onClick={() => toggle('size', size)}
                        style={{
                          width: '48px', height: '48px',
                          border: `1px solid ${filters.size === size ? '#C8A96B' : 'var(--border)'}`,
                          background: filters.size === size ? '#C8A96B' : 'transparent',
                          color: filters.size === size ? '#080808' : 'var(--fg)',
                          fontSize: '12px', fontFamily: 'var(--font-body)', fontWeight: 500,
                          cursor: 'pointer', transition: 'all 0.2s',
                        }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </FilterSection>

                {/* Price */}
                <FilterSection title="Price Range">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {PRICE_RANGES.map(range => {
                      const active = filters.minPrice === range.min && filters.maxPrice === range.max;
                      return (
                        <button key={range.label}
                          onClick={() => setPriceRange(range)}
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '0.75rem 0',
                            borderBottom: '1px solid var(--border)',
                            background: 'transparent', border: 'none',
                            borderBottom: '1px solid var(--border)',
                            cursor: 'pointer',
                            color: active ? '#C8A96B' : 'var(--fg)',
                            fontSize: '0.875rem', fontFamily: 'var(--font-body)',
                            transition: 'color 0.2s',
                          }}
                        >
                          <span>{range.label}</span>
                          {active && <Check size={14} style={{ color: '#C8A96B' }} />}
                        </button>
                      );
                    })}
                  </div>
                </FilterSection>

              </div>

              {/* Drawer footer */}
              <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '1rem' }}>
                <button onClick={clearAll}
                  style={{
                    flex: 1, padding: '0.875rem',
                    fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                    fontFamily: 'var(--font-body)', fontWeight: 500,
                    background: 'transparent', border: '1px solid var(--border)',
                    cursor: 'pointer', color: 'var(--fg)', transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#C8A96B'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  Clear All
                </button>
                <button onClick={() => setDrawerOpen(false)}
                  style={{
                    flex: 2, padding: '0.875rem',
                    fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                    fontFamily: 'var(--font-body)', fontWeight: 500,
                    background: '#080808', border: '1px solid #080808',
                    cursor: 'pointer', color: '#F0EDE8',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#C8A96B'}
                  onMouseLeave={e => e.currentTarget.style.background = '#080808'}
                >
                  View {totalCount} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Product grid ── */}
      <div className="container-luxury" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        {loading ? (
          <SkeletonGrid count={12} />
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <p className="font-heading" style={{ fontSize: '1.75rem' }}>No pieces found</p>
            <p style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>Try adjusting your filters</p>
            <button onClick={clearAll}
              style={{ marginTop: '0.5rem', padding: '0.75rem 2rem', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: 'transparent', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--fg)' }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"          >
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '4rem' }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                style={{
                  width: '40px', height: '40px', fontSize: '13px',
                  fontFamily: 'var(--font-body)',
                  background: p === page ? 'var(--fg)' : 'transparent',
                  color: p === page ? 'var(--bg)' : 'var(--fg)',
                  border: `1px solid ${p === page ? 'var(--fg)' : 'var(--border)'}`,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (p !== page) e.currentTarget.style.borderColor = '#C8A96B'; }}
                onMouseLeave={e => { if (p !== page) e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Helper components ── */
function FilterSection({ title, children }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <p style={{ fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--fg-subtle)', fontFamily: 'var(--font-body)', fontWeight: 500, marginBottom: '1rem' }}>
        {title}
      </p>
      {children}
    </div>
  );
}

function FilterPill({ label, onRemove }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        padding: '3px 10px',
        border: '1px solid #C8A96B',
        fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase',
        fontFamily: 'var(--font-body)', color: '#C8A96B',
        whiteSpace: 'nowrap', flexShrink: 0,
      }}
    >
      {label}
      <button onClick={onRemove}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#C8A96B', padding: 0, display: 'flex', alignItems: 'center' }}>
        <X size={10} />
      </button>
    </motion.span>
  );
}
