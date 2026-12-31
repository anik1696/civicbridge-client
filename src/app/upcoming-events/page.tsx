"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CalendarSearch, Search } from "lucide-react";
import { api } from "@/lib/api";
import { EVENT_TYPES, type SocialEvent } from "@/types/event";
import { EventCard } from "@/components/EventCard";
import { EventsGridSkeleton } from "@/components/Skeletons";
import { SectionHeader } from "@/components/SectionHeader";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function UpcomingEventsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("search") || "";
  const initialType = searchParams.get("type") || "All";
  const initialSort =
    searchParams.get("sort") === "latest" ? "latest" : "soonest";

  const [events, setEvents] = useState<SocialEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState(initialType);
  const [sortOrder, setSortOrder] = useState<"soonest" | "latest">(initialSort);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (selectedType && selectedType !== "All") params.set("type", selectedType);
    if (sortOrder !== "soonest") params.set("sort", sortOrder);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [search, selectedType, sortOrder, pathname, router]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      setError(null);
      api
        .getUpcomingEvents({
          search: search.trim(),
          type: selectedType,
          sort: sortOrder,
        })
        .then((data) => {
          if (active) setEvents(data);
        })
        .catch((err) => {
          if (active) {
            setError(
              err instanceof Error
                ? err.message
                : "Failed to load upcoming events."
            );
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, selectedType, sortOrder]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Public Event Directory"
          title="Upcoming Social Events"
          description="Only active, future-dated community events are shown here. Filter by cause or search by neighborhood."
          align="left"
        />
        <Link
          href="/create-event"
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          Host a New Event
        </Link>
      </div>

      <div className="surface-card mt-8 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, neighborhood, or keyword..."
              className="h-11 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-4 text-sm text-stone-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-order"
              className="text-xs font-semibold uppercase tracking-wider text-stone-500"
            >
              Sort:
            </label>
            <select
              id="sort-order"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "soonest" | "latest")
              }
              className="h-10 rounded-xl border border-stone-300 bg-white px-3 text-sm text-stone-900"
            >
              <option value="soonest">Soonest First</option>
              <option value="latest">Furthest Date First</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["All", ...EVENT_TYPES].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                selectedType === type
                  ? "bg-teal-700 text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {loading ? (
          <EventsGridSkeleton count={6} />
        ) : error ? (
          <div className="surface-card rounded-2xl p-10 text-center">
            <CalendarSearch className="mx-auto h-10 w-10 text-stone-400" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              Unable to load events
            </h3>
            <p className="mt-1 text-sm text-stone-600">{error}</p>
          </div>
        ) : events.length === 0 ? (
          <div className="surface-card rounded-2xl p-12 text-center">
            <CalendarSearch className="mx-auto h-10 w-10 text-teal-700" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              No matching upcoming events found
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Try clearing your search filter or create a new local event.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function UpcomingEventsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <EventsGridSkeleton count={6} />
        </div>
      }
    >
      <UpcomingEventsContent />
    </Suspense>
  );
}
