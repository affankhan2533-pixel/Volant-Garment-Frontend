import HeroSection from '../components/home/HeroSection.jsx';
import MarqueeStrip from '../components/home/MarqueeStrip.jsx';
import FeaturedProducts from '../components/home/FeaturedProducts.jsx';
import BrandBanner from '../components/home/BrandBanner.jsx';
import Testimonials from '../components/home/Testimonials.jsx';

export const metadata = {
  title: 'Volant Garment — Premium Luxury Shirts',
  description: 'Discover premium luxury shirts crafted from the finest fabrics. Timeless silhouettes for the discerning few.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <FeaturedProducts />
      <BrandBanner />
      <Testimonials />
    </>
  );
}
