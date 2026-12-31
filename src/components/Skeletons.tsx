export function EventCardSkeleton() {
  return (
    <div className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="aspect-[16/10] w-full animate-pulse bg-stone-200" />
      <div className="flex flex-1 flex-col p-5 space-y-3">
        <div className="h-3.5 w-28 animate-pulse rounded bg-stone-200" />
        <div className="h-5 w-4/5 animate-pulse rounded bg-stone-200" />
        <div className="space-y-2 pt-1">
          <div className="h-3.5 w-full animate-pulse rounded bg-stone-200" />
          <div className="h-3.5 w-3/4 animate-pulse rounded bg-stone-200" />
        </div>
        <div className="h-4 w-1/2 animate-pulse rounded bg-stone-200 pt-2" />
        <div className="mt-auto pt-4">
          <div className="h-10 w-full animate-pulse rounded-xl bg-stone-200" />
        </div>
      </div>
    </div>
  );
}

export function EventsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <EventCardSkeleton key={idx} />
      ))}
    </div>
  );
}
