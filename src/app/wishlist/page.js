'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import useWishlistStore from '../../store/useWishlistStore.js';
import useAuthStore from '../../store/useAuthStore.js';
import ProductCard from '../../components/common/ProductCard.jsx';
import Button from '../../components/ui/Button.jsx';
import { staggerContainer } from '../../animations/variants.js';

export default function WishlistPage() {
  const { wishlist, fetchWishlist, loading } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) fetchWishlist();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <Heart size={48} className="text-[#E5E2DC]" />
        <h2 className="font-heading text-2xl">Sign in to view your wishlist</h2>
        <Link href="/login"><Button variant="black">Sign In</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container-luxury py-12">
        <div className="mb-10">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8A96B] mb-2">Saved Items</p>
          <h1 className="font-heading text-4xl">Your Wishlist</h1>
          <p className="text-[#9E9B95] text-sm mt-1">{wishlist.length} pieces saved</p>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center gap-4">
            <Heart size={48} className="text-[#E5E2DC]" />
            <p className="font-heading text-2xl">Nothing saved yet</p>
            <p className="text-sm text-[#9E9B95]">Browse our collection and save your favourites</p>
            <Link href="/collection"><Button variant="black">Explore Collection</Button></Link>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {wishlist.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
