export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-20">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass dark:glass-dark h-36 animate-pulse rounded-3xl" />
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="glass dark:glass-dark aspect-[4/3] animate-pulse rounded-3xl" />
        ))}
      </div>
    </div>
  );
}



