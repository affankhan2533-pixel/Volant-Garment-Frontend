'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { fadeInUp } from '../../animations/variants.js';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <div style={{ backgroundColor: '#0C0C0C', color: '#F0EDE8', padding: '5rem 0', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.45em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
          Get in Touch
        </p>
        <h1 className="font-heading" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 300 }}>
          Contact Us
        </h1>
      </div>

      <div className="section-padding">
        <div className="container-luxury">
          <div className="grid md:grid-cols-2 gap-16">

            {/* Info */}
            <div>
              <p style={{ fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#C8A96B', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
                Reach Out
              </p>
              <h2 className="font-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1.5rem' }}>
                We'd Love to Hear From You
              </h2>
              <p style={{ color: 'var(--fg-muted)', lineHeight: 1.8, marginBottom: '3rem', fontSize: '0.9rem' }}>
                Whether you have a question about sizing, a custom order inquiry, or simply want
                to share your experience — our team is here for you.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                {[
                  { icon: Mail, label: 'Email', value: 'rizwankhan992043@gmail.com' },
                  { icon: Phone, label: 'Phone', value: '+91 99204 31770' },
                  { icon: MapPin, label: 'Address', value: 'Grd Floor, Opposite Shiv Mandir, Prem Nagar, LBS Marg Road, Sion Dharavi, Mumbai 400017' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', border: '1px solid #C8A96B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={16} style={{ color: '#C8A96B' }} />
                    </div>
                    <div>
                      <p style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginBottom: '0.25rem', fontFamily: 'var(--font-body)' }}>{label}</p>
                      <p style={{ fontSize: '0.875rem', color: 'var(--fg)' }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
              {sent ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', textAlign: 'center', padding: '4rem 0' }}>
                  <div style={{ width: '64px', height: '64px', background: '#C8A96B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={24} style={{ color: '#0C0C0C' }} />
                  </div>
                  <h3 className="font-heading" style={{ fontSize: '1.75rem' }}>Message Sent</h3>
                  <p style={{ color: 'var(--fg-muted)', fontSize: '0.875rem' }}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {[
                      { label: 'Your Name', key: 'name', type: 'text' },
                      { label: 'Email Address', key: 'email', type: 'email' },
                    ].map(({ label, key, type }) => (
                      <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>{label}</label>
                        <input type={type} value={form[key]} onChange={(e) => setForm(p => ({ ...p, [key]: e.target.value }))} required
                          style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)', padding: '0.75rem 0', fontSize: '0.875rem', color: 'var(--fg)', outline: 'none', fontFamily: 'var(--font-body)', transition: 'border-color 0.2s' }}
                          onFocus={(e) => e.target.style.borderBottomColor = '#C8A96B'}
                          onBlur={(e) => e.target.style.borderBottomColor = 'var(--border)'}
                        />
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>Subject</label>
                    <input type="text" value={form.subject} onChange={(e) => setForm(p => ({ ...p, subject: e.target.value }))} required
                      style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)', padding: '0.75rem 0', fontSize: '0.875rem', color: 'var(--fg)', outline: 'none', fontFamily: 'var(--font-body)', transition: 'border-color 0.2s' }}
                      onFocus={(e) => e.target.style.borderBottomColor = '#C8A96B'}
                      onBlur={(e) => e.target.style.borderBottomColor = 'var(--border)'}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>Message</label>
                    <textarea rows={5} value={form.message} onChange={(e) => setForm(p => ({ ...p, message: e.target.value }))} required placeholder="Tell us how we can help…"
                      style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)', padding: '0.75rem 0', fontSize: '0.875rem', color: 'var(--fg)', outline: 'none', fontFamily: 'var(--font-body)', resize: 'none', transition: 'border-color 0.2s' }}
                      onFocus={(e) => e.target.style.borderBottomColor = '#C8A96B'}
                      onBlur={(e) => e.target.style.borderBottomColor = 'var(--border)'}
                    />
                  </div>

                  <button type="submit"
                    style={{ alignSelf: 'flex-start', padding: '0.875rem 3rem', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500, background: 'var(--fg)', color: 'var(--bg)', border: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
