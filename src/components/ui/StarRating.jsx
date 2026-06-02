import { Star } from 'lucide-react';
import { getStars } from '../../lib/utils.js';

/**
 * Star rating display component
 */
export default function StarRating({ rating = 0, size = 14, showCount, count }) {
  const stars = getStars(rating);

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => (
          <Star
            key={i}
            size={size}
            className={
              type === 'full'
                ? 'fill-[#C8A96B] text-[#C8A96B]'
                : type === 'half'
                ? 'fill-[#C8A96B]/50 text-[#C8A96B]'
                : 'fill-transparent text-[#9E9B95]'
            }
          />
        ))}
      </div>
      {showCount && (
        <span className="text-[11px] text-[#9E9B95] ml-1">({count || 0})</span>
      )}
    </div>
  );
}
