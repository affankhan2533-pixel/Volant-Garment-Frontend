'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import useCartStore from '../../store/useCartStore.js';
import useAuthStore from '../../store/useAuthStore.js';
import { formatPrice } from '../../lib/utils.js';
import Button from '../../components/ui/Button.jsx';
import { staggerContainer, staggerItem } from '../../animations/variants.js';

export default function CartPage() {
  const { cart, fetchCart, updateItem, removeItem, clearCart, loading } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) fetchCart();
  }, [isAuthenticated]);

  const items = cart?.items || [];
  const subtotal = cart?.totalPrice || 0;
  const shipping = subtotal > 5000 ? 0 : 299;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <ShoppingBag size={48} className="text-[#E5E2DC]" />
        <h2 className="font-heading text-2xl">Sign in to view your bag</h2>
        <Link href="/login"><Button variant="black">Sign In</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container-luxury py-12">
        <h1 className="font-heading text-4xl mb-10">Your Bag</h1>

        {items.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center gap-4">
            <ShoppingBag size={48} className="text-[#E5E2DC]" />
            <p className="font-heading text-2xl">Your bag is empty</p>
            <Link href="/collection"><Button variant="black">Continue Shopping</Button></Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Items */}
            <div className="lg:col-span-2">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col divide-y divide-[#E5E2DC] dark:divide-[#2A2A2A]"
              >
                {items.map((item) => (
                  <motion.div
                    key={item._id}
                    variants={staggerItem}
                    layout
                    className="flex gap-5 py-6"
                  >
                    <Link href={`/products/${item.product?.slug}`} className="relative w-24 h-32 flex-shrink-0 bg-[#F2F0ED] dark:bg-[#1A1A1A]">
                      <Image
                        src={item.product?.images?.[0]?.url || '/placeholder-shirt.jpg'}
                        alt={item.product?.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between">
                        <div>
                          <Link href={`/products/${item.product?.slug}`} className="font-medium hover:text-[#C8A96B] transition-colors">
                            {item.product?.name}
                          </Link>
                          <p className="text-sm text-[#9E9B95] mt-1">Size: {item.size}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item._id)}
                          className="text-[#9E9B95] hover:text-red-500 transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-[#E5E2DC] dark:border-[#2A2A2A]">
                          <button onClick={() => updateItem(item._id, item.quantity - 1)} className="px-3 py-2 hover:bg-[#F2F0ED] dark:hover:bg-[#1A1A1A] transition-colors">
                            <Minus size={12} />
                          </button>
                          <span className="px-4 text-sm">{item.quantity}</span>
                          <button onClick={() => updateItem(item._id, item.quantity + 1)} className="px-3 py-2 hover:bg-[#F2F0ED] dark:hover:bg-[#1A1A1A] transition-colors">
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <button
                onClick={clearCart}
                className="mt-4 text-[11px] tracking-widest uppercase text-[#9E9B95] hover:text-red-500 transition-colors"
              >
                Clear Bag
              </button>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="border border-[#E5E2DC] dark:border-[#2A2A2A] p-6 sticky top-24">
                <h2 className="font-heading text-xl mb-6">Order Summary</h2>

                <div className="flex flex-col gap-3 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-[#9E9B95]">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9E9B95]">Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9E9B95]">GST (18%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[11px] text-[#C8A96B]">
                      Add {formatPrice(5000 - subtotal)} more for free shipping
                    </p>
                  )}
                </div>

                <div className="border-t border-[#E5E2DC] dark:border-[#2A2A2A] pt-4 mb-6">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span className="font-heading text-xl">{formatPrice(total)}</span>
                  </div>
                </div>

                <Link href="/checkout" className="block">
                  <Button variant="black" size="lg" className="w-full">
                    Proceed to Checkout <ArrowRight size={14} />
                  </Button>
                </Link>

                <Link href="/collection" className="block mt-3">
                  <Button variant="outline" size="md" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
