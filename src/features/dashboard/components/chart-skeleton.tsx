export function ChartSkeleton() {
  return (
    <div className="relative h-64 overflow-hidden rounded-xl bg-white/[0.02]">
      <div className="absolute inset-0 flex flex-col justify-end gap-1 p-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-px w-full border-t border-white/5"
            style={{ marginBottom: `${(i + 1) * 6}%` }}
          />
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 animate-pulse bg-gradient-to-t from-indigo-500/5 to-transparent" />
      <div className="absolute bottom-8 left-4 right-4">
        <div className="h-16 animate-pulse rounded bg-white/[0.03]" />
      </div>
    </div>
  );
}
