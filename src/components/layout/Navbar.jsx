'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, User, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import useAuthStore from '../../store/useAuthStore.js';
import useCartStore from '../../store/useCartStore.js';
import SearchModal from '../common/SearchModal.jsx';

const navLinks = [
  { label: 'Collection', href: '/collection' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { isAuthenticated } = useAuthStore();
  const { cart, toggleCart } = useCartStore();

  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted]       = useState(false);

  const isHome = pathname === '/';

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalItems     = cart?.totalItems || 0;
  const isTransparent  = isHome && !scrolled;

  // ── Navbar colours ──────────────────────────────────────────────────────────
  // Transparent over hero (dark bg) → white text
  // Scrolled / other pages → theme-aware surface + dark text
  const navBg   = isTransparent
    ? 'bg-transparent border-transparent'
    : 'bg-[#F5F2ED]/96 dark:bg-[#080808]/96 backdrop-blur-md border-b border-[#E0DDD7] dark:border-[#222222]';

  // Always white on hero, theme-aware elsewhere
  const textCls = isTransparent
    ? 'text-[#F0EDE8]'
    : 'text-[#0A0A0A] dark:text-[#F0EDE8]';

  const hoverCls = 'hover:text-[#C8A96B] transition-colors duration-200';

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  return (
    <>
      {/* ── Main nav bar ─────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
      >
        <div className="container-luxury flex items-center justify-between h-16 md:h-[72px]">

          {/* ── Left links (desktop) ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[10px] tracking-[0.15em] uppercase font-medium font-body ${textCls} ${hoverCls} ${pathname === link.href ? '!text-[#C8A96B]' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Centre logo ── */}
          <Link
            href="/"
            className={`absolute left-1/2 -translate-x-1/2 font-heading text-xl md:text-2xl tracking-[0.2em] uppercase font-light whitespace-nowrap transition-all duration-300 hover:tracking-[0.28em] ${textCls}`}
          >
            Volant Garment
          </Link>

          {/* ── Right links + icons (desktop) ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[10px] tracking-[0.15em] uppercase font-medium font-body ${textCls} ${hoverCls} ${pathname === link.href ? '!text-[#C8A96B]' : ''}`}
              >
                {link.label}
              </Link>
            ))}

            {/* Icon cluster */}
            <div className="flex items-center gap-4 ml-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className={`${textCls} ${hoverCls} bg-transparent border-none cursor-pointer p-0`}
              >
                <Search size={18} />
              </button>

              {/* Wishlist */}
              <Link href="/wishlist" aria-label="Wishlist" className={`${textCls} ${hoverCls}`}>
                <Heart size={18} />
              </Link>

              {/* Cart */}
              <button
                onClick={toggleCart}
                aria-label="Cart"
                className={`relative ${textCls} ${hoverCls} bg-transparent border-none cursor-pointer p-0`}
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-[17px] h-[17px] bg-[#C8A96B] text-[#0C0C0C] text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Account */}
              <Link
                href={isAuthenticated ? '/profile' : '/login'}
                aria-label="Account"
                className={`${textCls} ${hoverCls}`}
              >
                <User size={18} />
              </Link>

              {/* Theme toggle */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className={`${textCls} ${hoverCls} bg-transparent border-none cursor-pointer p-0`}
                >
                  {resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
            </div>
          </div>

          {/* ── Mobile: cart + hamburger ── */}
          <div className="flex md:hidden items-center gap-4 ml-auto">
            <button
              onClick={toggleCart}
              aria-label="Cart"
              className={`relative ${textCls} bg-transparent border-none cursor-pointer p-0`}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-[17px] h-[17px] bg-[#C8A96B] text-[#0C0C0C] text-[9px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className={`${textCls} bg-transparent border-none cursor-pointer p-0`}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile full-screen menu ───────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#F8F5F0] dark:bg-[#0C0C0C] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 text-[#0C0C0C] dark:text-[#F0EDE8] bg-transparent border-none cursor-pointer"
            >
              <X size={24} />
            </button>

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-heading text-3xl tracking-[0.2em] uppercase text-[#0C0C0C] dark:text-[#F0EDE8]"
            >
              Volant Garment
            </Link>

            <div className="flex flex-col items-center gap-6">
              {[
                ...navLinks,
                { label: 'Wishlist', href: '/wishlist' },
                { label: isAuthenticated ? 'Profile' : 'Login', href: isAuthenticated ? '/profile' : '/login' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[11px] tracking-[0.2em] uppercase font-medium font-body text-[#0C0C0C] dark:text-[#F0EDE8] hover:text-[#C8A96B] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {mounted && (
              <button
                onClick={toggleTheme}
                className="text-[#0C0C0C] dark:text-[#F0EDE8] bg-transparent border-none cursor-pointer"
              >
                {resolvedTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Search modal ─────────────────────────────────────────────────── */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
