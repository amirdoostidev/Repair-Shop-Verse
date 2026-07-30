'use client';

export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#121216] rounded-[2rem] border border-slate-100 dark:border-zinc-800/80 p-5 flex flex-col h-full shadow-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-square bg-slate-200/70 dark:bg-zinc-800/70 rounded-[1.5rem] overflow-hidden mb-5 animate-shimmer">
        <div className="absolute top-3 right-3 w-28 h-6 rounded-full bg-slate-300/80 dark:bg-zinc-700/80" />
      </div>

      {/* Content Skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Meta Bar */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="w-16 h-4 bg-slate-200/80 dark:bg-zinc-800/80 rounded-md" />
          <div className="w-20 h-4 bg-slate-200/80 dark:bg-zinc-800/80 rounded-md" />
        </div>

        {/* Title Placeholder Lines */}
        <div className="space-y-2 mb-5">
          <div className="w-full h-4 bg-slate-200/90 dark:bg-zinc-800/90 rounded-lg" />
          <div className="w-2/3 h-4 bg-slate-200/90 dark:bg-zinc-800/90 rounded-lg" />
        </div>

        {/* Footer Price & Button */}
        <div className="mt-auto pt-2">
          <div className="flex items-center justify-between">
            <div className="w-28 h-6 bg-slate-200/90 dark:bg-zinc-800/90 rounded-lg" />
          </div>

          <div className="w-full mt-4 h-12 bg-slate-200/80 dark:bg-zinc-800/80 rounded-2xl animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export default function ProductGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 md:gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
