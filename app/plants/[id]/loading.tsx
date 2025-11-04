export default function LoadingPlant() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-16">
      <div className="h-56 w-full animate-pulse rounded-3xl bg-white/40 dark:bg-white/5" />
      <div className="mt-4 h-6 w-40 animate-pulse rounded-full bg-white/40 dark:bg-white/5" />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-40 animate-pulse rounded-3xl bg-white/40 dark:bg-white/5" />
        ))}
      </div>
    </div>
  );
}



