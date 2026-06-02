'use client';
import Link from 'next/link';
import { Globe, Share2, Mail, Phone } from 'lucide-react';

const socials = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: Share2, href: '#', label: 'Share' },
  { icon: Mail, href: '#', label: 'Email' },
  { icon: Phone, href: '#', label: 'Phone' },
];

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/collection?filter=new' },
    { label: 'Best Sellers', href: '/collection?filter=bestseller' },
    { label: 'Luxury Collection', href: '/collection?category=luxury' },
    { label: 'Lookbook', href: '/lookbook' },
  ],
  Help: [
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Shipping & Returns', href: '/shipping' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
  ],
  Brand: [
    { label: 'Our Story', href: '/about' },
    { label: 'Craftsmanship', href: '/about#craft' },
    { label: 'Sustainability', href: '/about#sustainability' },
    { label: 'Press', href: '/press' },
  ],
};

export default function Footer() {
  return (
    /* Footer is always dark — intentional luxury design */
    <footer style={{ backgroundColor: '#0C0C0C', color: '#F0EDE8' }}>

      {/* ── Newsletter ── */}
      <div style={{ borderBottom: '1px solid #1E1E1E' }}>
        <div className="container-luxury" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'flex-start' }}
            className="md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h3 className="font-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.5rem' }}>
                Join the Inner Circle
              </h3>
              <p style={{ color: '#9E9B95', fontSize: '0.875rem', maxWidth: '360px' }}>
                Exclusive access to new collections, private sales, and editorial content.
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}
              style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', width: '100%', maxWidth: '420px' }}
            >
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #3A3835',
                  padding: '0.75rem 0',
                  fontSize: '0.875rem',
                  color: '#F0EDE8',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => e.target.style.borderBottomColor = '#C8A96B'}
                onBlur={(e) => e.target.style.borderBottomColor = '#3A3835'}
              />
              <button type="submit"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: '#C8A96B', fontFamily: 'var(--font-body)', fontWeight: 500,
                  whiteSpace: 'nowrap', paddingBottom: '0.75rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#F0EDE8'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#C8A96B'}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Main links ── */}
      <div className="container-luxury" style={{ paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2.5rem' }}
          className="md:grid-cols-4"
        >
          {/* Brand column */}
          <div style={{ gridColumn: 'span 2' }} className="md:col-span-1">
            <Link href="/"
              style={{
                fontFamily: 'var(--font-heading)', fontSize: '1.25rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: '#F0EDE8', textDecoration: 'none', display: 'block', marginBottom: '1rem',
              }}
            >
              Volant Garment
            </Link>
            <p style={{ color: '#6B6860', fontSize: '0.8rem', lineHeight: 1.75, maxWidth: '240px', marginBottom: '1.5rem' }}>
              Crafted for those who understand that true luxury lies in the details.
              Premium fabrics, timeless silhouettes.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  style={{ color: '#3A3835', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C8A96B'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#3A3835'}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#6B6860', marginBottom: '1.25rem', fontFamily: 'var(--font-body)' }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}
                      style={{ fontSize: '0.8rem', color: '#6B6860', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#F0EDE8'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#6B6860'}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop: '1px solid #1E1E1E' }}>
        <div className="container-luxury"
          style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}
          className="container-luxury md:flex-row"
        >
          <p style={{ color: '#3A3835', fontSize: '11px', fontFamily: 'var(--font-body)' }}>
            © {new Date().getFullYear()} Volant Garment. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} href="#"
                style={{ color: '#3A3835', fontSize: '11px', textDecoration: 'none', transition: 'color 0.2s', fontFamily: 'var(--font-body)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#6B6860'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#3A3835'}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
