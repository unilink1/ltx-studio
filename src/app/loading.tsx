export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen bg-cinematic">
      {/* Header skeleton */}
      <div className="h-14 border-b border-border px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-surface-3 animate-pulse" />
          <div className="w-24 h-4 rounded-lg bg-surface-3 animate-pulse" />
        </div>
        <div className="hidden lg:flex gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="w-20 h-8 rounded-xl bg-surface-3 animate-pulse" />
          ))}
        </div>
        <div className="w-28 h-7 rounded-full bg-surface-3 animate-pulse" />
      </div>

      {/* Content skeleton */}
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-6 pt-8 pb-28 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="w-48 h-6 rounded-lg bg-surface-3 animate-pulse" />
            <div className="w-full h-40 rounded-2xl bg-surface-3 animate-pulse" />
            <div className="w-full h-12 rounded-xl bg-surface-3 animate-pulse" />
            <div className="w-full h-12 rounded-xl bg-surface-3 animate-pulse" />
          </div>
          <div className="w-full aspect-[9/16] max-h-[480px] rounded-2xl bg-surface-3 animate-pulse" />
        </div>
      </main>
    </div>
  );
}
