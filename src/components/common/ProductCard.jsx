'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { formatPrice, discountPercent, getProductImage } from '../../lib/utils.js';
import useCartStore from '../../store/useCartStore.js';
import useWishlistStore from '../../store/useWishlistStore.js';
import useAuthStore from '../../store/useAuthStore.js';
import StarRating from '../ui/StarRating.jsx';
import { staggerItem } from '../../animations/variants.js';
import { toast } from '../../hooks/useToast.js';

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore();
  const { toggle, isInWishlist } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  const inWishlist = isInWishlist(product._id);
  const discount   = discountPercent(product.price, product.discountPrice);

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast('Please sign in to add items to your bag'); return; }
    const available = product.sizes?.find((s) => s.stock > 0);
    if (!available) { toast('Out of stock'); return; }
    const result = await addToCart(product._id, available.size, 1);
    if (!result.success) toast(result.message);
    else toast('Added to your bag', 'success');
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast('Please sign in to save items'); return; }
    await toggle(product._id);
  };

  return (
    <motion.div
      variants={staggerItem}
      className="group relative shimmer-hover"
    >
      <Link href={`/products/${product.slug}`} className="block">

        {/* ── Image ── */}
        <div className="relative aspect-[3/4] overflow-hidden bg-theme-alt">
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Image
              src={getProductImage(product)}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              unoptimized={getProductImage(product).startsWith('/shirts/')}
            />
          </motion.div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNewArrival && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                style={{ background: '#080808', color: '#F0EDE8', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', padding: '3px 8px', fontFamily: 'var(--font-body)' }}
              >
                New
              </motion.span>
            )}
            {discount > 0 && (
              <span style={{ background: '#C8A96B', color: '#080808', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', padding: '3px 8px', fontFamily: 'var(--font-body)' }}>
                -{discount}%
              </span>
            )}
          </div>

          {/* Hover action overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex flex-col items-end justify-between p-3 z-10"
            style={{ background: 'linear-gradient(to top, rgba(8,8,8,0.5) 0%, transparent 50%)' }}
          >
            {/* Wishlist */}
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className="w-9 h-9 flex items-center justify-center shadow-lg"
              style={{ background: 'var(--bg)', border: 'none', cursor: 'pointer' }}
              aria-label="Wishlist"
            >
              <Heart
                size={15}
                style={{ color: inWishlist ? '#C8A96B' : 'var(--fg)', fill: inWishlist ? '#C8A96B' : 'transparent' }}
              />
            </motion.button>

            {/* Quick add */}
            <motion.button
              whileHover={{ backgroundColor: '#C8A96B', color: '#080808' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleQuickAdd}
              className="w-full flex items-center justify-center gap-2"
              style={{
                background: '#080808', color: '#F0EDE8',
                fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase',
                padding: '10px', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontWeight: 500,
                transition: 'background 0.25s, color 0.25s',
              }}
            >
              <ShoppingBag size={12} />
              Quick Add
            </motion.button>
          </motion.div>
        </div>

        {/* ── Info ── */}
        <div className="pt-3 pb-1">
          <p style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginBottom: '0.35rem', fontFamily: 'var(--font-body)' }}>
            {product.category}
          </p>
          <motion.h3
            className="font-heading"
            style={{ fontSize: '1.05rem', lineHeight: 1.25, marginBottom: '0.4rem', color: 'var(--fg)' }}
            whileHover={{ color: '#C8A96B' }}
            transition={{ duration: 0.2 }}
          >
            {product.name}
          </motion.h3>
          <StarRating rating={product.ratings} size={11} showCount count={product.numReviews} />
          <div className="flex items-center gap-2 mt-1.5">
            {product.discountPrice ? (
              <>
                <span style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--fg)' }}>{formatPrice(product.discountPrice)}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--fg-subtle)', textDecoration: 'line-through' }}>{formatPrice(product.price)}</span>
              </>
            ) : (
              <span style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--fg)' }}>{formatPrice(product.price)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
