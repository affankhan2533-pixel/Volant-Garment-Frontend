'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import useCartStore from '../../store/useCartStore.js';
import useAuthStore from '../../store/useAuthStore.js';
import { formatPrice, getProductImage } from '../../lib/utils.js';
import { drawerVariants, overlayVariants } from '../../animations/variants.js';
import Button from '../ui/Button.jsx';

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateItem, removeItem, fetchCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  // Fetch cart when drawer opens
  useEffect(() => {
    if (isOpen && isAuthenticated) fetchCart();
  }, [isOpen, isAuthenticated]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const items = cart?.items || [];
  const total = cart?.totalPrice || 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#F8F5F0] dark:bg-[#0F0F0F] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E2DC] dark:border-[#2A2A2A]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#C8A96B]" />
                <span className="font-heading text-lg tracking-wider">
                  Your Bag
                </span>
                {items.length > 0 && (
                  <span className="text-[11px] text-[#9E9B95]">({items.length} items)</span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="text-[#9E9B95] hover:text-[#0F0F0F] dark:hover:text-[#F8F5F0] transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!isAuthenticated ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={40} className="text-[#E5E2DC]" />
                  <p className="font-heading text-xl">Sign in to view your bag</p>
                  <Link href="/login" onClick={closeCart}>
                    <Button variant="black" size="sm">Sign In</Button>
                  </Link>
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={40} className="text-[#E5E2DC]" />
                  <p className="font-heading text-xl">Your bag is empty</p>
                  <p className="text-sm text-[#9E9B95]">Discover our luxury collection</p>
                  <Link href="/collection" onClick={closeCart}>
                    <Button variant="black" size="sm">Shop Now</Button>
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {items.map((item) => (
                    <motion.div
                      key={item._id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 flex-shrink-0 bg-[#F2F0ED] dark:bg-[#1A1A1A]">
                        <Image
                          src={item.product?.images?.[0]?.url || '/placeholder-shirt.jpg'}
                          alt={item.product?.name || 'Product'}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <Link
                            href={`/products/${item.product?.slug}`}
                            onClick={closeCart}
                            className="text-sm font-medium hover:text-[#C8A96B] transition-colors line-clamp-1"
                          >
                            {item.product?.name}
                          </Link>
                          <p className="text-[11px] text-[#9E9B95] mt-0.5">
                            Size: {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Quantity */}
                          <div className="flex items-center gap-2 border border-[#E5E2DC] dark:border-[#2A2A2A]">
                            <button
                              onClick={() => updateItem(item._id, item.quantity - 1)}
                              className="p-1.5 hover:bg-[#E5E2DC] dark:hover:bg-[#2A2A2A] transition-colors"
                              aria-label="Decrease"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateItem(item._id, item.quantity + 1)}
                              className="p-1.5 hover:bg-[#E5E2DC] dark:hover:bg-[#2A2A2A] transition-colors"
                              aria-label="Increase"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => removeItem(item._id)}
                              className="text-[#9E9B95] hover:text-red-500 transition-colors"
                              aria-label="Remove"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5E2DC] dark:border-[#2A2A2A] flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#9E9B95] tracking-wider uppercase text-[10px]">Subtotal</span>
                  <span className="font-heading text-xl">{formatPrice(total)}</span>
                </div>
                <p className="text-[11px] text-[#9E9B95]">
                  Shipping and taxes calculated at checkout
                </p>
                <Link href="/checkout" onClick={closeCart} className="w-full">
                  <Button variant="black" size="lg" className="w-full">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Link href="/cart" onClick={closeCart} className="w-full">
                  <Button variant="outline" size="md" className="w-full">
                    View Full Cart
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
