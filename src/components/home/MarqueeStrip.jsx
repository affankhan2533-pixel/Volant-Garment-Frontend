'use client';
/**
 * Marquee strip — gold background, always visible in both themes
 */
const items = [
  'Egyptian Cotton', '✦', 'Italian Linen', '✦', 'Japanese Chambray',
  '✦', 'Hand Finished', '✦', 'Timeless Design', '✦', 'Premium Quality',
  '✦', 'Free Shipping Over ₹5000', '✦',
];

export default function MarqueeStrip() {
  return (
    <div
      style={{ backgroundColor: '#C8A96B', padding: '10px 0', overflow: 'hidden' }}
      aria-hidden="true"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: '10px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#0C0C0C',
              fontWeight: 500,
              margin: '0 1.75rem',
              fontFamily: 'var(--font-body)',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
