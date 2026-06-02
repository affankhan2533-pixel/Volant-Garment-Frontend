'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { productService } from '../../services/productService.js';
import { formatPrice, debounce, getProductImage } from '../../lib/utils.js';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Debounced search
  const doSearch = debounce(async (q) => {
    if (!q.trim()) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await productService.getAll({ keyword: q, limit: 6 });
      setResults(res.data.products || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, 400);

  const handleChange = (e) => {
    setQuery(e.target.value);
    doSearch(e.target.value);
  };

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#F8F5F0] dark:bg-[#0F0F0F] shadow-2xl"
          >
            {/* Search input */}
            <div className="container-luxury py-6 flex items-center gap-4">
              <Search size={20} className="text-[#9E9B95] flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleChange}
                placeholder="Search for shirts, collections…"
                className="flex-1 bg-transparent text-lg outline-none text-[#0F0F0F] dark:text-[#F8F5F0] placeholder:text-[#9E9B95]"
              />
              <button onClick={onClose} className="text-[#9E9B95] hover:text-[#0F0F0F] dark:hover:text-[#F8F5F0] transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Results */}
            {(results.length > 0 || loading) && (
              <div className="container-luxury pb-8">
                <div className="border-t border-[#E5E2DC] dark:border-[#2A2A2A] pt-6">
                  {loading ? (
                    <div className="flex gap-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-3 flex-1">
                          <div className="skeleton w-16 h-20" />
                          <div className="flex flex-col gap-2 flex-1">
                            <div className="skeleton h-3 w-3/4" />
                            <div className="skeleton h-3 w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="text-[10px] tracking-widest uppercase text-[#9E9B95] mb-4">
                        {results.length} results for "{query}"
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {results.map((product) => (
                          <Link
                            key={product._id}
                            href={`/products/${product.slug}`}
                            onClick={onClose}
                            className="group flex flex-col gap-2"
                          >
                            <div className="relative aspect-[3/4] bg-[#F2F0ED] dark:bg-[#1A1A1A] overflow-hidden">
                              <Image
                                src={getProductImage(product)}
                                alt={product.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="150px"
                              />
                            </div>
                            <p className="text-xs font-medium line-clamp-1 group-hover:text-[#C8A96B] transition-colors">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#9E9B95]">
                              {formatPrice(product.discountPrice || product.price)}
                            </p>
                          </Link>
                        ))}
                      </div>

                      {results.length > 0 && (
                        <Link
                          href={`/collection?keyword=${query}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-2 mt-6 text-[11px] tracking-widest uppercase text-[#C8A96B] hover:gap-3 transition-all"
                        >
                          View all results <ArrowRight size={14} />
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
