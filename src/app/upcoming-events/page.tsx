"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CalendarSearch, Plus, Search } from "lucide-react";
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
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          title="Upcoming Events"
          description="Browse upcoming drives in your area. Past events are hidden automatically."
          align="left"
          onCanvas
        />
        <Link
          href="/create-event"
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          <Plus className="h-4 w-4" />
          <span>Host a New Event</span>
        </Link>
      </div>

      {/* Polished Filter Bar */}
      <div className="surface-card mt-10 rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, neighborhood, or keyword..."
              className="h-11 w-full rounded-full border border-stone-200 bg-stone-50/70 pl-11 pr-4 text-sm text-[#0f172a] placeholder:text-stone-400 transition focus:border-[#ea580c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ea580c]/15"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Sort
            </span>
            <div
              className="inline-flex rounded-full border border-stone-200 bg-stone-100/80 p-1"
              role="group"
              aria-label="Sort events by date"
            >
              <button
                type="button"
                onClick={() => setSortOrder("soonest")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                  sortOrder === "soonest"
                    ? "bg-white text-[#ea580c] shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                )}
              >
                Soonest
              </button>
              <button
                type="button"
                onClick={() => setSortOrder("latest")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                  sortOrder === "latest"
                    ? "bg-white text-[#ea580c] shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                )}
              >
                Latest
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div className="flex flex-wrap gap-2">
            {["All", ...EVENT_TYPES].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer",
                  selectedType === type
                    ? "bg-[#ea580c] text-white shadow-sm"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-[#ea580c]/30 hover:text-[#ea580c]"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          {!loading && !error ? (
            <p className="text-xs font-semibold text-stone-500">
              {events.length} {events.length === 1 ? "event" : "events"} found
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-10">
        {loading ? (
          <EventsGridSkeleton count={6} />
        ) : error ? (
          <div className="surface-card rounded-3xl p-10 text-center">
            <CalendarSearch className="mx-auto h-10 w-10 text-stone-400" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0f172a]">
              Unable to load events
            </h3>
            <p className="mt-1 text-sm text-stone-600">{error}</p>
          </div>
        ) : events.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <CalendarSearch className="mx-auto h-10 w-10 text-[#ea580c]" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0f172a]">
              No matching upcoming events found
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Try clearing your search filter or create a new local event.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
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
