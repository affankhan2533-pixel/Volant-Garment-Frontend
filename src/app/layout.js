import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Providers from '../components/layout/Providers.jsx';
import PageTransition from '../components/common/PageTransition.jsx';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Volant Garment — Premium Luxury Shirts',
    template: '%s | Volant Garment',
  },
  description:
    'Discover premium luxury shirts crafted from the finest Egyptian cotton, Italian linen, and Japanese chambray. Timeless silhouettes for the discerning few.',
  keywords: ['luxury shirts', 'premium shirts', 'Egyptian cotton', 'designer shirts', 'luxury fashion'],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      {/*
        body has NO hardcoded bg/text classes.
        All colours come from CSS vars (--bg, --fg) defined in globals.css.
        The ThemeProvider adds/removes class="dark" on <html>,
        which triggers the .dark { } overrides in globals.css.
      */}
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <Navbar />
          {/* main gets padding-top: var(--navbar-h) from globals.css automatically */}
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
