export const SkeletonLine = ({ className = '' }) => (
  <div className={`animate-pulse rounded-md bg-white/[0.06] ${className}`} />
);

export const SkeletonCard = () => (
  <div className="glass-card p-6 space-y-4">
    <SkeletonLine className="h-4 w-1/3" />
    <SkeletonLine className="h-8 w-2/3" />
    <SkeletonLine className="h-3 w-full" />
    <SkeletonLine className="h-3 w-4/5" />
  </div>
);

export const SkeletonList = ({ rows = 3 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="glass-card p-4 flex items-center gap-4">
        <SkeletonLine className="h-10 w-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <SkeletonLine className="h-3 w-1/3" />
          <SkeletonLine className="h-3 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);
