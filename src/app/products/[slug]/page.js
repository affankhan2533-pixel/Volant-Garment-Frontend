'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, Star, Minus, Plus } from 'lucide-react';
import { productService } from '../../../services/productService.js';
import useCartStore from '../../../store/useCartStore.js';
import useWishlistStore from '../../../store/useWishlistStore.js';
import useAuthStore from '../../../store/useAuthStore.js';
import { formatPrice, discountPercent } from '../../../lib/utils.js';
import Button from '../../../components/ui/Button.jsx';
import StarRating from '../../../components/ui/StarRating.jsx';
import { toast } from '../../../hooks/useToast.js';
import { fadeInLeft, fadeInRight, staggerContainer, staggerItem } from '../../../animations/variants.js';

export default function ProductPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { addToCart, loading: cartLoading } = useCartStore();
  const { toggle, isInWishlist } = useWishlistStore();
  const { isAuthenticated, user } = useAuthStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    productService.getOne(slug)
      .then((res) => {
        setProduct(res.data.product);
        // Default to first available size
        const first = res.data.product.sizes?.find((s) => s.stock > 0);
        if (first) setSelectedSize(first.size);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) { toast('Please sign in to add items to your bag'); return; }
    if (!selectedSize) { toast('Please select a size'); return; }
    const result = await addToCart(product._id, selectedSize, quantity);
    if (result.success) toast('Added to your bag', 'success');
    else toast(result.message, 'error');
  };

  // Buy Now — adds to cart then immediately goes to checkout
  const handleBuyNow = async () => {
    if (!isAuthenticated) { toast('Please sign in to continue'); router.push('/login'); return; }
    if (!selectedSize) { toast('Please select a size'); return; }
    setBuyNowLoading(true);
    const result = await addToCart(product._id, selectedSize, quantity);
    setBuyNowLoading(false);
    if (result.success) {
      router.push('/checkout');
    } else {
      toast(result.message, 'error');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) { toast('Please sign in to save items'); return; }
    const msg = await toggle(product._id);
    if (msg) toast(msg, 'success');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast('Please sign in to leave a review'); return; }
    setSubmittingReview(true);
    try {
      await productService.addReview(product._id, { rating: reviewRating, comment: reviewText });
      toast('Review submitted', 'success');
      setReviewText('');
      // Refresh product
      const res = await productService.getOne(slug);
      setProduct(res.data.product);
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="container-luxury py-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="skeleton aspect-[3/4]" />
            <div className="flex flex-col gap-4">
              <div className="skeleton h-6 w-1/3" />
              <div className="skeleton h-10 w-3/4" />
              <div className="skeleton h-4 w-1/4" />
              <div className="skeleton h-20 w-full mt-4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-heading text-2xl">Product not found</p>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const discount = discountPercent(product.price, product.discountPrice);
  const selectedSizeData = product.sizes?.find((s) => s.size === selectedSize);
  const maxQty = selectedSizeData?.stock || 0;

  return (
    <div className="min-h-screen">
      <div className="container-luxury py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* ── Images ── */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate="visible"
            className="flex gap-4"
          >
            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex flex-col gap-2 w-16 flex-shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-square border-2 transition-all ${i === activeImage ? 'border-[#C8A96B]' : 'border-transparent'}`}
                  >
                    <Image src={img.url} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-[#F2F0ED] dark:bg-[#1A1A1A]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images?.[activeImage]?.url || '/shirts/image.png'}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    unoptimized={product.images?.[activeImage]?.url?.startsWith('/shirts/')}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNewArrival && (
                  <span className="bg-[#0F0F0F] text-[#F8F5F0] text-[9px] tracking-widest uppercase px-3 py-1">New</span>
                )}
                {discount > 0 && (
                  <span className="bg-[#C8A96B] text-[#0F0F0F] text-[9px] tracking-widest uppercase px-3 py-1">-{discount}%</span>
                )}
              </div>

              {/* Image nav arrows */}
              {product.images?.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((p) => (p - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#F8F5F0]/80 dark:bg-[#0F0F0F]/80 flex items-center justify-center hover:bg-[#C8A96B] transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setActiveImage((p) => (p + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#F8F5F0]/80 dark:bg-[#0F0F0F]/80 flex items-center justify-center hover:bg-[#C8A96B] transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* ── Details ── */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8A96B] mb-2">
              {product.category}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.ratings} size={14} showCount count={product.numReviews} />
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-heading text-2xl">
                {formatPrice(product.discountPrice || product.price)}
              </span>
              {product.discountPrice && (
                <span className="text-[#9E9B95] line-through text-lg">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <div className="w-12 h-px bg-[#C8A96B] mb-6" />

            <p className="text-sm text-[#6B6860] dark:text-[#9E9B95] leading-relaxed mb-8">
              {product.shortDescription || product.description?.slice(0, 200)}
            </p>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-widest uppercase text-[#9E9B95]">Select Size</p>
                <button className="text-[10px] tracking-widest uppercase text-[#C8A96B] hover:underline">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map(({ size, stock }) => (
                  <button
                    key={size}
                    onClick={() => stock > 0 && setSelectedSize(size)}
                    disabled={stock === 0}
                    className={`w-12 h-12 border text-sm transition-all relative
                      ${selectedSize === size ? 'border-[#C8A96B] text-[#C8A96B]' : 'border-[#E5E2DC] dark:border-[#2A2A2A]'}
                      ${stock === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:border-[#C8A96B]'}
                    `}
                  >
                    {size}
                    {stock === 0 && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-full h-px bg-[#9E9B95] rotate-45 absolute" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {selectedSizeData && (
                <p className="text-[11px] text-[#9E9B95] mt-2">
                  {maxQty} in stock
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <p className="text-[10px] tracking-widest uppercase text-[#9E9B95]">Qty</p>
              <div className="flex items-center border border-[#E5E2DC] dark:border-[#2A2A2A]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-[#F2F0ED] dark:hover:bg-[#1A1A1A] transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-sm min-w-[40px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  className="px-3 py-2 hover:bg-[#F2F0ED] dark:hover:bg-[#1A1A1A] transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 mb-8">
              {/* Add to Bag */}
              <div className="flex gap-3">
                <Button
                  variant="black"
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                  loading={cartLoading}
                  disabled={!selectedSize || maxQty === 0}
                >
                  <ShoppingBag size={16} />
                  {maxQty === 0 ? 'Out of Stock' : 'Add to Bag'}
                </Button>
                <button
                  onClick={handleWishlist}
                  className="w-14 h-14 border border-[#E5E2DC] dark:border-[#2A2A2A] flex items-center justify-center hover:border-[#C8A96B] transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart
                    size={18}
                    className={inWishlist ? 'fill-[#C8A96B] text-[#C8A96B]' : ''}
                  />
                </button>
              </div>

              {/* Buy Now — skip cart, go straight to checkout */}
              {maxQty > 0 && (
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full"
                  onClick={handleBuyNow}
                  loading={buyNowLoading}
                  disabled={!selectedSize}
                >
                  Buy Now
                </Button>
              )}
            </div>

            {/* Product details */}
            <div className="border-t border-[#E5E2DC] dark:border-[#2A2A2A] pt-6 flex flex-col gap-3">
              {product.fabric && (
                <div className="flex gap-4 text-sm">
                  <span className="text-[#9E9B95] w-24 flex-shrink-0">Fabric</span>
                  <span>{product.fabric}</span>
                </div>
              )}
              {product.fit && (
                <div className="flex gap-4 text-sm">
                  <span className="text-[#9E9B95] w-24 flex-shrink-0">Fit</span>
                  <span className="capitalize">{product.fit}</span>
                </div>
              )}
              {product.color && (
                <div className="flex gap-4 text-sm">
                  <span className="text-[#9E9B95] w-24 flex-shrink-0">Color</span>
                  <span>{product.color}</span>
                </div>
              )}
              {product.sku && (
                <div className="flex gap-4 text-sm">
                  <span className="text-[#9E9B95] w-24 flex-shrink-0">SKU</span>
                  <span className="text-[#9E9B95]">{product.sku}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* ── Tabs: Description / Care / Reviews ── */}
        <div className="mt-20 border-t border-[#E5E2DC] dark:border-[#2A2A2A]">
          <div className="flex gap-8 pt-6 mb-10">
            {['description', 'care', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[11px] tracking-widest uppercase pb-2 border-b-2 transition-all ${activeTab === tab ? 'border-[#C8A96B] text-[#C8A96B]' : 'border-transparent text-[#9E9B95] hover:text-[#0F0F0F] dark:hover:text-[#F8F5F0]'}`}
              >
                {tab} {tab === 'reviews' && `(${product.numReviews})`}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <p className="text-sm leading-relaxed text-[#6B6860] dark:text-[#9E9B95]">
                {product.description}
              </p>
            </motion.div>
          )}

          {activeTab === 'care' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              {product.careInstructions?.length > 0 ? (
                <ul className="flex flex-col gap-3">
                  {product.careInstructions.map((inst, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#6B6860] dark:text-[#9E9B95]">
                      <span className="text-[#C8A96B] mt-0.5">—</span>
                      {inst}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#9E9B95]">Care instructions not available.</p>
              )}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl">
              {/* Review form */}
              {isAuthenticated && (
                <form onSubmit={handleReviewSubmit} className="mb-10 p-6 border border-[#E5E2DC] dark:border-[#2A2A2A]">
                  <h3 className="font-heading text-xl mb-4">Write a Review</h3>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setReviewRating(star)}>
                        <Star
                          size={20}
                          className={star <= reviewRating ? 'fill-[#C8A96B] text-[#C8A96B]' : 'text-[#E5E2DC]'}
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience with this piece…"
                    rows={4}
                    required
                    className="w-full bg-transparent border border-[#E5E2DC] dark:border-[#2A2A2A] p-3 text-sm outline-none focus:border-[#C8A96B] transition-colors resize-none"
                  />
                  <Button type="submit" variant="black" size="sm" className="mt-3" loading={submittingReview}>
                    Submit Review
                  </Button>
                </form>
              )}

              {/* Reviews list */}
              {product.reviews?.length === 0 ? (
                <p className="text-sm text-[#9E9B95]">No reviews yet. Be the first to review this piece.</p>
              ) : (
                <div className="flex flex-col gap-6">
                  {product.reviews?.map((review) => (
                    <div key={review._id} className="border-b border-[#E5E2DC] dark:border-[#2A2A2A] pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#C8A96B] rounded-full flex items-center justify-center text-[#0F0F0F] text-xs font-bold">
                            {review.name?.[0]?.toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{review.name}</p>
                            <p className="text-[10px] text-[#9E9B95]">
                              {new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size={12} />
                      </div>
                      <p className="text-sm text-[#6B6860] dark:text-[#9E9B95] leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
