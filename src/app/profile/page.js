'use client';
import { useEffect, useState, lazy, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Package, MapPin, LogOut,
  Edit3, Check, X, Plus, Trash2, ShoppingBag, Loader
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore.js';
import { orderService } from '../../services/orderService.js';
import { authService } from '../../services/authService.js';
import { formatPrice } from '../../lib/utils.js';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { toast } from '../../hooks/useToast.js';
import { fadeInUp, staggerContainer, staggerItem } from '../../animations/variants.js';

// Lazy load map to avoid SSR issues
const AddressMap = lazy(() => import('../../components/common/AddressMap.jsx'));

const TABS = [
  { id: 'profile',   label: 'My Profile', icon: User },
  { id: 'orders',    label: 'Orders',      icon: Package },
  { id: 'addresses', label: 'Addresses',   icon: MapPin },
];

const STATUS_STYLES = {
  processing: { bg: '#FEF3C7', color: '#92400E', label: 'Processing' },
  confirmed:  { bg: '#DBEAFE', color: '#1E40AF', label: 'Confirmed' },
  shipped:    { bg: '#EDE9FE', color: '#5B21B6', label: 'Shipped' },
  delivered:  { bg: '#D1FAE5', color: '#065F46', label: 'Delivered' },
  cancelled:  { bg: '#FEE2E2', color: '#991B1B', label: 'Cancelled' },
};

const EMPTY_ADDR = {
  fullName: '', phone: '', addressLine1: '', addressLine2: '',
  city: '', state: '', postalCode: '', country: 'India', isDefault: false,
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, updateProfile, loading, fetchMe } = useAuthStore();
  const [activeTab, setActiveTab]     = useState('profile');
  const [orders, setOrders]           = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [form, setForm]               = useState({ name: '', email: '' });
  const [editing, setEditing]         = useState(false);
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [addrForm, setAddrForm]       = useState(EMPTY_ADDR);
  const [addrLoading, setAddrLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    if (user) setForm({ name: user.name || '', email: user.email || '' });
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (activeTab === 'orders' && isAuthenticated) {
      setOrdersLoading(true);
      orderService.getMyOrders()
        .then((res) => setOrders(res.data.orders || []))
        .catch(console.error)
        .finally(() => setOrdersLoading(false));
    }
  }, [activeTab, isAuthenticated]);

  const handleSave = async (e) => {
    e.preventDefault();
    const result = await updateProfile(form);
    if (result.success) { toast('Profile updated', 'success'); setEditing(false); }
    else toast(result.message, 'error');
  };

  // Called when user clicks on map — auto-fills address fields
  const handleMapSelect = (location) => {
    setAddrForm(prev => ({
      ...prev,
      addressLine1: location.addressLine1 || prev.addressLine1,
      addressLine2: location.addressLine2 || prev.addressLine2,
      city:         location.city         || prev.city,
      state:        location.state        || prev.state,
      postalCode:   location.postalCode   || prev.postalCode,
      country:      location.country      || prev.country,
    }));
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const required = ['fullName', 'phone', 'addressLine1', 'city', 'state', 'postalCode'];
    if (required.some(f => !addrForm[f]?.trim())) {
      toast('Please fill all required fields', 'error'); return;
    }
    setAddrLoading(true);
    try {
      await authService.addAddress(addrForm);
      await fetchMe();
      toast('Address saved successfully', 'success');
      setShowAddAddr(false);
      setAddrForm(EMPTY_ADDR);
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to save address', 'error');
    } finally {
      setAddrLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await authService.deleteAddress(addressId);
      await fetchMe();
      toast('Address removed', 'success');
    } catch { toast('Failed to remove address', 'error'); }
  };

  const handleLogout = async () => { await logout(); router.push('/'); };
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  // Shared input style — always visible text
  const inputStyle = {
    width: '100%', background: 'transparent', border: 'none',
    borderBottom: '1px solid var(--border-dark)',
    padding: '0.65rem 0', fontSize: '0.9rem',
    color: 'var(--fg)',   // explicit — fixes invisible text in light mode
    outline: 'none', fontFamily: 'var(--font-body)',
    transition: 'border-color 0.25s', caretColor: '#C8A96B',
  };
  const labelStyle = {
    fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em',
    textTransform: 'uppercase', color: 'var(--fg-muted)',
    fontFamily: 'var(--font-body)', display: 'block', marginBottom: '0.35rem',
  };
  const fieldWrap = { display: 'flex', flexDirection: 'column' };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(160deg,#080808 0%,#161210 100%)', padding: '4rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='1' height='4' x='0' fill='%23C8A96B'/%3E%3Crect width='4' height='1' y='0' fill='%23C8A96B'/%3E%3C/svg%3E")`, backgroundSize: '4px 4px' }} />
        <div className="container-luxury" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}
            style={{ width: '88px', height: '88px', background: 'linear-gradient(135deg,#D4B97A,#C8A96B,#A8893B)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', boxShadow: '0 0 0 4px rgba(200,169,107,0.2)' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: '#080808', fontWeight: 600 }}>{initials}</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem,3vw,2rem)', color: '#F0EDE8', fontWeight: 600, marginBottom: '0.35rem' }}>{user?.name}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
            style={{ fontSize: '0.875rem', color: '#9A9790', marginBottom: '0.5rem' }}>{user?.email}</motion.p>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
            style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C8A96B', fontFamily: 'var(--font-body)', border: '1px solid rgba(200,169,107,0.3)', padding: '3px 12px' }}>
            {user?.role === 'admin' ? 'Administrator' : 'Member'}
          </motion.span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)', position: 'sticky', top: '72px', zIndex: 30 }}>
        <div className="container-luxury" style={{ display: 'flex', overflowX: 'auto' }}>
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 1.5rem', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: 'transparent', border: 'none', cursor: 'pointer', borderBottom: activeTab === id ? '2px solid #C8A96B' : '2px solid transparent', color: activeTab === id ? '#C8A96B' : 'var(--fg-muted)', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>
              <Icon size={14} />{label}
            </button>
          ))}
          <button onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 1.5rem', marginLeft: 'auto', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: 'transparent', border: 'none', cursor: 'pointer', borderBottom: '2px solid transparent', color: '#DC2626', whiteSpace: 'nowrap' }}>
            <LogOut size={14} />Sign Out
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container-luxury section-padding">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} variants={fadeInUp} initial="hidden" animate="visible" exit={{ opacity: 0, y: -10 }}
            style={{ maxWidth: '760px', margin: '0 auto' }}>

            {/* Profile */}
            {activeTab === 'profile' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
                  <div><p className="label-text mb-1">Account</p><h2 className="font-heading" style={{ fontSize: 'clamp(1.5rem,3vw,2rem)' }}>My Profile</h2></div>
                  {!editing && (
                    <button onClick={() => setEditing(true)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: 'transparent', border: '1px solid var(--border)', padding: '0.5rem 1rem', cursor: 'pointer', color: 'var(--fg)', transition: 'border-color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#C8A96B'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                      <Edit3 size={13} />Edit
                    </button>
                  )}
                </div>
                {editing ? (
                  <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <Input label="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                    <Input label="Email Address" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <Button type="submit" variant="black" size="md" loading={loading}><Check size={14} />Save</Button>
                      <Button type="button" variant="outline" size="md" onClick={() => { setEditing(false); setForm({ name: user.name, email: user.email }); }}><X size={14} />Cancel</Button>
                    </div>
                  </form>
                ) : (
                  <motion.div variants={staggerContainer} initial="hidden" animate="visible">
                    {[{ label: 'Full Name', value: user?.name }, { label: 'Email Address', value: user?.email }, { label: 'Account Type', value: user?.role === 'admin' ? 'Administrator' : 'Member' }].map(({ label, value }) => (
                      <motion.div key={label} variants={staggerItem} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 0', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-subtle)', fontFamily: 'var(--font-body)' }}>{label}</span>
                        <span style={{ fontSize: '0.9rem', color: 'var(--fg)', fontWeight: 500 }}>{value || '—'}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

            {/* Orders */}
            {activeTab === 'orders' && (
              <div>
                <div style={{ marginBottom: '2.5rem' }}><p className="label-text mb-1">History</p><h2 className="font-heading" style={{ fontSize: 'clamp(1.5rem,3vw,2rem)' }}>Order History</h2></div>
                {ordersLoading ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>{[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: '100px' }} />)}</div>
                ) : orders.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '64px', height: '64px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShoppingBag size={24} style={{ color: 'var(--fg-subtle)' }} /></div>
                    <h3 className="font-heading" style={{ fontSize: '1.5rem' }}>No orders yet</h3>
                    <Button variant="black" size="md" onClick={() => router.push('/collection')}>Start Shopping</Button>
                  </div>
                ) : (
                  <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {orders.map(order => {
                      const s = STATUS_STYLES[order.orderStatus] || STATUS_STYLES.processing;
                      return (
                        <motion.div key={order._id} variants={staggerItem} style={{ border: '1px solid var(--border)', padding: '1.5rem', transition: 'border-color 0.2s' }}
                          onMouseEnter={e => e.currentTarget.style.borderColor = '#C8A96B'}
                          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <div>
                              <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg-subtle)', fontFamily: 'var(--font-body)', marginBottom: '0.2rem' }}>#{order._id.slice(-8).toUpperCase()}</p>
                              <p style={{ fontSize: '0.8rem', color: 'var(--fg-muted)' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
                              <span style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '3px 10px', fontFamily: 'var(--font-body)', background: s.bg, color: s.color }}>{s.label}</span>
                              <span className="font-heading" style={{ fontSize: '1.1rem' }}>{formatPrice(order.totalAmount)}</span>
                            </div>
                          </div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--fg-muted)' }}>{order.orderItems?.length} item{order.orderItems?.length !== 1 ? 's' : ''}</p>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </div>
            )}

            {/* Addresses */}
            {activeTab === 'addresses' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  <div><p className="label-text mb-1">Saved</p><h2 className="font-heading" style={{ fontSize: 'clamp(1.5rem,3vw,2rem)' }}>Addresses</h2></div>
                  <button onClick={() => setShowAddAddr(!showAddAddr)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: showAddAddr ? '#C8A96B' : 'transparent', border: '1px solid #C8A96B', padding: '0.5rem 1.25rem', cursor: 'pointer', color: showAddAddr ? '#080808' : '#C8A96B', transition: 'all 0.2s' }}>
                    {showAddAddr ? <X size={13} /> : <Plus size={13} />}
                    {showAddAddr ? 'Cancel' : 'Add Address'}
                  </button>
                </div>

                {/* Add address form */}
                <AnimatePresence>
                  {showAddAddr && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }}
                      style={{ overflow: 'hidden', marginBottom: '2rem' }}>
                      <div style={{ border: '1px solid var(--border)', padding: '2rem' }}>
                        <h3 className="font-heading" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>New Address</h3>

        {/* Interactive map */}
                        <div style={{ marginBottom: '1.75rem' }}>
                          <p style={{ ...labelStyle, marginBottom: '0.75rem' }}>📍 Click on map to auto-fill address</p>
                          <div style={{ position: 'relative', zIndex: 1, isolation: 'isolate' }}>
                            <Suspense fallback={
                              <div style={{ height: '280px', background: 'var(--bg-alt)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--fg-muted)' }}>
                                <Loader size={16} className="animate-spin" />
                                <span style={{ fontSize: '0.875rem' }}>Loading map…</span>
                              </div>
                            }>
                              <AddressMap onLocationSelect={handleMapSelect} />
                            </Suspense>
                          </div>
                        </div>

                        <form onSubmit={handleAddAddress}>
                          <div className="grid sm:grid-cols-2 gap-5" style={{ marginBottom: '1.25rem' }}>
                            <div style={fieldWrap}>
                              <label style={labelStyle}>Full Name *</label>
                              <input style={inputStyle} value={addrForm.fullName} onChange={e => setAddrForm(p => ({ ...p, fullName: e.target.value }))} placeholder="Recipient name"
                                onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                            </div>
                            <div style={fieldWrap}>
                              <label style={labelStyle}>Phone Number *</label>
                              <input style={inputStyle} value={addrForm.phone} onChange={e => setAddrForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210"
                                onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                            </div>
                          </div>

                          <div style={{ ...fieldWrap, marginBottom: '1.25rem' }}>
                            <label style={labelStyle}>Address Line 1 *</label>
                            <input style={inputStyle} value={addrForm.addressLine1} onChange={e => setAddrForm(p => ({ ...p, addressLine1: e.target.value }))} placeholder="House / Flat / Street"
                              onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                          </div>

                          <div style={{ ...fieldWrap, marginBottom: '1.25rem' }}>
                            <label style={labelStyle}>Address Line 2</label>
                            <input style={inputStyle} value={addrForm.addressLine2} onChange={e => setAddrForm(p => ({ ...p, addressLine2: e.target.value }))} placeholder="Area / Landmark (optional)"
                              onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                          </div>

                          <div className="grid sm:grid-cols-3 gap-5" style={{ marginBottom: '1.25rem' }}>
                            {[
                              { key: 'city', label: 'City *', placeholder: 'Mumbai' },
                              { key: 'state', label: 'State *', placeholder: 'Maharashtra' },
                              { key: 'postalCode', label: 'Postal Code *', placeholder: '400001' },
                            ].map(({ key, label, placeholder }) => (
                              <div key={key} style={fieldWrap}>
                                <label style={labelStyle}>{label}</label>
                                <input style={inputStyle} value={addrForm[key]} onChange={e => setAddrForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder}
                                  onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                              </div>
                            ))}
                          </div>

                          <div style={{ ...fieldWrap, marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>Country</label>
                            <input style={inputStyle} value={addrForm.country} onChange={e => setAddrForm(p => ({ ...p, country: e.target.value }))}
                              onFocus={e => e.target.style.borderBottomColor = '#C8A96B'} onBlur={e => e.target.style.borderBottomColor = 'var(--border-dark)'} />
                          </div>

                          <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', marginBottom: '1.75rem' }}>
                            <input type="checkbox" checked={addrForm.isDefault} onChange={e => setAddrForm(p => ({ ...p, isDefault: e.target.checked }))}
                              style={{ accentColor: '#C8A96B', width: '16px', height: '16px' }} />
                            <span style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>Set as default address</span>
                          </label>

                          <Button type="submit" variant="black" size="md" loading={addrLoading}>
                            <Check size={14} /> Save Address
                          </Button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Saved addresses list */}
                {!user?.addresses?.length && !showAddAddr ? (
                  <div style={{ textAlign: 'center', padding: '4rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '64px', height: '64px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={24} style={{ color: 'var(--fg-subtle)' }} /></div>
                    <h3 className="font-heading" style={{ fontSize: '1.5rem' }}>No addresses saved</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>Click "Add Address" above to save your first address</p>
                  </div>
                ) : (
                  <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid sm:grid-cols-2 gap-4">
                    {user?.addresses?.map(addr => (
                      <motion.div key={addr._id} variants={staggerItem}
                        style={{ border: '1px solid var(--border)', padding: '1.5rem', position: 'relative', transition: 'border-color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = '#C8A96B'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                        {addr.isDefault && (
                          <span style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8A96B', fontFamily: 'var(--font-body)' }}>Default</span>
                        )}
                        <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--fg)' }}>{addr.fullName}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--fg-muted)', lineHeight: 1.7 }}>
                          {addr.addressLine1}{addr.addressLine2 && `, ${addr.addressLine2}`}<br />
                          {addr.city}, {addr.state} {addr.postalCode}<br />
                          {addr.phone}
                        </p>
                        <button onClick={() => handleDeleteAddress(addr._id)}
                          style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#DC2626', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', padding: 0 }}>
                          <Trash2 size={12} /> Remove
                        </button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
