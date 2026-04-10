export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_0.9fr]">
        <div className="space-y-4">
          <div className="h-72 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="h-48 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
            <div className="h-48 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
          </div>
          <div className="h-40 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
        </div>
        <div className="space-y-4">
          <div className="h-64 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
          <div className="h-48 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
        </div>
      </div>

      <div className="h-64 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
    </div>
  );
}
