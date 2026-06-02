/**
 * Skeleton loader for product cards
 */
export default function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3">
      {/* Image skeleton */}
      <div className="skeleton aspect-[3/4] w-full rounded-none" />
      {/* Text skeletons */}
      <div className="flex flex-col gap-2 px-1">
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton h-4 w-1/3 mt-1" />
      </div>
    </div>
  );
}

/**
 * Skeleton grid for product listings
 */
export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
