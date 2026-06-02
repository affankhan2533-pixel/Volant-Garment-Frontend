'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Lock, CreditCard, Truck, Check, ChevronRight } from 'lucide-react';
import useCartStore from '../../store/useCartStore.js';
import useAuthStore from '../../store/useAuthStore.js';
import { orderService } from '../../services/orderService.js';
import { formatPrice, getProductImage } from '../../lib/utils.js';
import { toast } from '../../hooks/useToast.js';

const STEPS = [
  { id: 0, label: 'Delivery',  icon: Truck },
  { id: 1, label: 'Payment',   icon: CreditCard },
  { id: 2, label: 'Confirm',   icon: Check },
];

const inputCls = {
  width: '100%', background: 'transparent',
  border: 'none', borderBottom: '2px solid #2A2A2A',
  padding: '0.875rem 0', fontSize: '0.95rem',
  color: '#F0EDE8', outline: 'none',
  fontFamily: 'var(--font-body)',
  transition: 'border-color 0.25s',
  caretColor: '#C8A96B',
};
const labelCls = {
  fontSize: '10px', letterSpacing: '0.25em',
  textTransform: 'uppercase', color: '#6B6860',
  fontFamily: 'var(--font-body)', fontWeight: 500,
  display: 'block', marginBottom: '0.35rem',
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, fetchCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const [shipping, setShipping] = useState({
    fullName: '', phone: '', addressLine1: '', addressLine2: '',
    city: '', state: '', postalCode: '', country: 'India',
  });
  const [payment, setPayment] = useState({ method: 'cod' });

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    fetchCart();
    if (user) setShipping(p => ({ ...p, fullName: user.name || '' }));
  }, [isAuthenticated]);

  const items     = cart?.items || [];
  const subtotal  = cart?.totalPrice || 0;
  const shipCost  = subtotal > 5000 ? 0 : 299;
  const tax       = Math.round(subtotal * 0.18);
  const total     = subtotal + shipCost + tax - discount;

  const validateShipping = () =>
    ['fullName','phone','addressLine1','city','state','postalCode'].every(f => shipping[f]?.trim());

  const handlePlaceOrder = async () => {
    if (!validateShipping()) { toast('Please fill all required fields', 'error'); return; }
    setLoading(true);
    try {
      const orderItems = items.map(item => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images?.[0]?.url || '',
        price: item.price, size: item.size, quantity: item.quantity,
      }));
      const res = await orderService.create({
        orderItems, shippingInfo: shipping,
        paymentInfo: { method: payment.method, status: payment.method === 'cod' ? 'pending' : 'paid' },
        couponCode: couponCode || undefined,
        itemsPrice: subtotal, taxPrice: tax, shippingPrice: shipCost, totalAmount: total,
      });
      toast('Order placed successfully!', 'success');
      router.push(`/orders/${res.data.order._id}`);
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to place order', 'error');
    } finally { setLoading(false); }
  };

  const applyCoupon = async () => {
    if (!couponCode) return;
    try {
      const api = (await import('../../services/api.js')).default;
      const res = await api.post('/coupons/validate', { code: couponCode, orderAmount: subtotal });
      setDiscount(res.data.coupon.discountAmount);
      toast(`Coupon applied! Saving ${formatPrice(res.data.coupon.discountAmount)}`, 'success');
    } catch (err) { toast(err.response?.data?.message || 'Invalid coupon', 'error'); }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#080808', color: '#F0EDE8' }}>

      {/* ── Top bar ── */}
      <div style={{ borderBottom: '1px solid #1E1E1E', padding: '1.5rem 0' }}>
        <div className="container-luxury" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F0EDE8' }}>
            Volant Garment
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '11px', color: '#6B6860', fontFamily: 'var(--font-body)' }}>
            <Lock size={12} style={{ color: '#C8A96B' }} />
            Secure Checkout
          </div>
        </div>
      </div>

      {/* ── Step indicator ── */}
      <div style={{ borderBottom: '1px solid #1E1E1E', background: '#0C0C0C' }}>
        <div className="container-luxury" style={{ display: 'flex', alignItems: 'center', padding: '1.25rem 0', gap: '0' }}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
              <button onClick={() => step > s.id && setStep(s.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  background: 'transparent', border: 'none', cursor: step > s.id ? 'pointer' : 'default',
                  padding: '0.25rem 0.75rem',
                }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: step === s.id ? '#C8A96B' : step > s.id ? '#2A2A2A' : '#1A1A1A',
                  border: `1px solid ${step === s.id ? '#C8A96B' : step > s.id ? '#3A3835' : '#2A2A2A'}`,
                  fontSize: '11px', fontWeight: 700, color: step === s.id ? '#080808' : step > s.id ? '#C8A96B' : '#6B6860',
                  fontFamily: 'var(--font-body)',
                }}>
                  {step > s.id ? <Check size={13} /> : s.id + 1}
                </div>
                <span style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', color: step === s.id ? '#F0EDE8' : '#6B6860', fontWeight: step === s.id ? 600 : 400 }}>
                  {s.label}
                </span>
              </button>
              {i < STEPS.length - 1 && <ChevronRight size={14} style={{ color: '#2A2A2A', margin: '0 0.25rem' }} />}
            </div>
          ))}
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="container-luxury" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', padding: '3rem var(--container-px, 3rem)' }}
        className="container-luxury grid lg:grid-cols-[1fr_400px] gap-12 py-12">

        {/* ── Left: Form ── */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>

              {/* Step 0: Delivery */}
              {step === 0 && (
                <div>
                  <div style={{ marginBottom: '2.5rem' }}>
                    <p style={{ ...labelCls, color: '#C8A96B', marginBottom: '0.5rem' }}>Step 1 of 3</p>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 600, color: '#F0EDE8' }}>
                      Delivery Address
                    </h2>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 2rem', marginBottom: '1.5rem' }}>
                    {[
                      { key: 'fullName', label: 'Full Name *', placeholder: 'Your full name', col: 'span 2' },
                      { key: 'phone', label: 'Phone Number *', placeholder: '+91 98765 43210', col: 'span 2' },
                      { key: 'addressLine1', label: 'Address Line 1 *', placeholder: 'House / Flat / Street', col: 'span 2' },
                      { key: 'addressLine2', label: 'Address Line 2', placeholder: 'Area / Landmark (optional)', col: 'span 2' },
                      { key: 'city', label: 'City *', placeholder: 'Mumbai', col: '1' },
                      { key: 'state', label: 'State *', placeholder: 'Maharashtra', col: '1' },
                      { key: 'postalCode', label: 'Postal Code *', placeholder: '400001', col: '1' },
                      { key: 'country', label: 'Country', placeholder: 'India', col: '1' },
                    ].map(({ key, label, placeholder, col }) => (
                      <div key={key} style={{ gridColumn: col === 'span 2' ? 'span 2' : 'auto' }}>
                        <label style={labelCls}>{label}</label>
                        <input
                          value={shipping[key]}
                          onChange={e => setShipping(p => ({ ...p, [key]: e.target.value }))}
                          placeholder={placeholder}
                          style={inputCls}
                          onFocus={e => e.target.style.borderBottomColor = '#C8A96B'}
                          onBlur={e => e.target.style.borderBottomColor = '#2A2A2A'}
                        />
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ background: '#C8A96B', color: '#080808' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => validateShipping() ? setStep(1) : toast('Please fill all required fields', 'error')}
                    style={{ marginTop: '1rem', padding: '1rem 3rem', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600, background: '#F0EDE8', color: '#080808', border: 'none', cursor: 'pointer', transition: 'all 0.25s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    Continue to Payment <ChevronRight size={14} />
                  </motion.button>
                </div>
              )}

              {/* Step 1: Payment */}
              {step === 1 && (
                <div>
                  <div style={{ marginBottom: '2.5rem' }}>
                    <p style={{ ...labelCls, color: '#C8A96B', marginBottom: '0.5rem' }}>Step 2 of 3</p>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 600, color: '#F0EDE8' }}>
                      Payment Method
                    </h2>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    {[
                      { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives at your door' },
                      { id: 'stripe', label: 'Credit / Debit Card', desc: 'Secure payment via Stripe — Visa, Mastercard, Amex' },
                    ].map(({ id, label, desc }) => (
                      <label key={id}
                        style={{
                          display: 'flex', alignItems: 'flex-start', gap: '1rem',
                          padding: '1.25rem 1.5rem',
                          border: `1px solid ${payment.method === id ? '#C8A96B' : '#2A2A2A'}`,
                          cursor: 'pointer', transition: 'border-color 0.2s',
                          background: payment.method === id ? 'rgba(200,169,107,0.05)' : 'transparent',
                        }}>
                        <input type="radio" name="payment" value={id} checked={payment.method === id}
                          onChange={() => setPayment({ method: id })}
                          style={{ accentColor: '#C8A96B', marginTop: '2px', width: '16px', height: '16px', flexShrink: 0 }} />
                        <div>
                          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#F0EDE8', marginBottom: '0.25rem' }}>{label}</p>
                          <p style={{ fontSize: '0.8rem', color: '#6B6860', fontFamily: 'var(--font-body)' }}>{desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Coupon */}
                  <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #1E1E1E', background: '#0C0C0C' }}>
                    <p style={{ ...labelCls, marginBottom: '1rem' }}>Coupon Code</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <input value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="Volant Garment20"
                        style={{ ...inputCls, flex: 1, borderBottomColor: '#2A2A2A' }}
                        onFocus={e => e.target.style.borderBottomColor = '#C8A96B'}
                        onBlur={e => e.target.style.borderBottomColor = '#2A2A2A'}
                      />
                      <button onClick={applyCoupon}
                        style={{ padding: '0 1.5rem', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600, background: 'transparent', border: '1px solid #C8A96B', color: '#C8A96B', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#C8A96B'; e.currentTarget.style.color = '#080808'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C8A96B'; }}>
                        Apply
                      </button>
                    </div>
                    {discount > 0 && <p style={{ fontSize: '12px', color: '#C8A96B', marginTop: '0.5rem' }}>✓ Saving {formatPrice(discount)}</p>}
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => setStep(0)}
                      style={{ padding: '1rem 2rem', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600, background: 'transparent', border: '1px solid #2A2A2A', color: '#9A9790', cursor: 'pointer' }}>
                      Back
                    </button>
                    <motion.button whileHover={{ background: '#C8A96B', color: '#080808' }} whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(2)}
                      style={{ flex: 1, padding: '1rem', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600, background: '#F0EDE8', color: '#080808', border: 'none', cursor: 'pointer', transition: 'all 0.25s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                      Review Order <ChevronRight size={14} />
                    </motion.button>
                  </div>
                </div>
              )}

              {/* Step 2: Confirm */}
              {step === 2 && (
                <div>
                  <div style={{ marginBottom: '2.5rem' }}>
                    <p style={{ ...labelCls, color: '#C8A96B', marginBottom: '0.5rem' }}>Step 3 of 3</p>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 600, color: '#F0EDE8' }}>
                      Review &amp; Confirm
                    </h2>
                  </div>

                  {/* Delivery summary */}
                  <div style={{ padding: '1.5rem', border: '1px solid #2A2A2A', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <p style={{ ...labelCls, margin: 0 }}>Delivering To</p>
                      <button onClick={() => setStep(0)} style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C8A96B', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Edit</button>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#F0EDE8', fontWeight: 600 }}>{shipping.fullName}</p>
                    <p style={{ fontSize: '0.8rem', color: '#9A9790', marginTop: '0.25rem', lineHeight: 1.6 }}>
                      {shipping.addressLine1}{shipping.addressLine2 && `, ${shipping.addressLine2}`}<br />
                      {shipping.city}, {shipping.state} {shipping.postalCode}<br />
                      {shipping.phone}
                    </p>
                  </div>

                  {/* Payment summary */}
                  <div style={{ padding: '1.5rem', border: '1px solid #2A2A2A', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <p style={{ ...labelCls, margin: 0 }}>Payment</p>
                      <button onClick={() => setStep(1)} style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C8A96B', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Edit</button>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#F0EDE8' }}>{payment.method === 'cod' ? 'Cash on Delivery' : 'Credit / Debit Card'}</p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: '#6B6860', fontSize: '11px', fontFamily: 'var(--font-body)' }}>
                    <Lock size={12} style={{ color: '#C8A96B' }} />
                    256-bit SSL encryption — your data is fully protected
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => setStep(1)}
                      style={{ padding: '1rem 2rem', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 600, background: 'transparent', border: '1px solid #2A2A2A', color: '#9A9790', cursor: 'pointer' }}>
                      Back
                    </button>
                    <motion.button whileHover={{ background: '#A8893B' }} whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      style={{ flex: 1, padding: '1rem', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 700, background: '#C8A96B', color: '#080808', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.25s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: loading ? 0.7 : 1 }}>
                      {loading ? (
                        <><span style={{ width: '16px', height: '16px', border: '2px solid #080808', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />Processing…</>
                      ) : (
                        <>Place Order — {formatPrice(total)}</>
                      )}
                    </motion.button>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Right: Order Summary ── */}
        <div style={{ position: 'sticky', top: '100px', alignSelf: 'start' }}>
          <div style={{ background: '#0C0C0C', border: '1px solid #1E1E1E', padding: '2rem' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#F0EDE8', marginBottom: '1.5rem', fontWeight: 600 }}>
              Order Summary
            </h3>

            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '280px', overflowY: 'auto' }}>
              {items.map(item => (
                <div key={item._id} style={{ display: 'flex', gap: '0.875rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: '56px', height: '70px', flexShrink: 0, background: '#1A1A1A', overflow: 'hidden' }}>
                    <Image src={item.product?.images?.[0]?.url || '/shirts/image.png'} alt={item.product?.name || 'Product'} fill style={{ objectFit: 'cover' }} unoptimized />
                    <span style={{ position: 'absolute', top: '-4px', right: '-4px', width: '18px', height: '18px', background: '#C8A96B', color: '#080808', fontSize: '9px', fontWeight: 700, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.quantity}
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.8rem', color: '#F0EDE8', fontWeight: 500, lineHeight: 1.3 }}>{item.product?.name}</p>
                    <p style={{ fontSize: '11px', color: '#6B6860', marginTop: '0.2rem' }}>Size: {item.size}</p>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: '#F0EDE8', fontWeight: 600, flexShrink: 0 }}>{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div style={{ borderTop: '1px solid #1E1E1E', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Subtotal', value: formatPrice(subtotal) },
                { label: 'Shipping', value: shipCost === 0 ? 'Free' : formatPrice(shipCost) },
                { label: 'GST (18%)', value: formatPrice(tax) },
                ...(discount > 0 ? [{ label: 'Discount', value: `-${formatPrice(discount)}`, gold: true }] : []),
              ].map(({ label, value, gold }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: '#6B6860' }}>{label}</span>
                  <span style={{ color: gold ? '#C8A96B' : '#9A9790' }}>{value}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #2A2A2A', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F0EDE8', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Total</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#C8A96B', fontWeight: 600 }}>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
