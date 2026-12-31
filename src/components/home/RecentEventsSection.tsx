"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarX2 } from "lucide-react";
import { api } from "@/lib/api";
import type { SocialEvent } from "@/types/event";
import { EventCard } from "@/components/EventCard";
import { EventsGridSkeleton } from "@/components/Skeletons";
import { SectionHeader } from "@/components/SectionHeader";
import { buttonVariants } from "@/components/ui/Button";

export function RecentEventsSection() {
  const [events, setEvents] = useState<SocialEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .getRecentEvents()
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load upcoming events."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Live Community Calendar"
          title="Recent Upcoming Events"
          description="Explore the next six community drives scheduled by local organizers. Join an initiative near you or launch your own."
          align="left"
        />
        <Link
          href="/upcoming-events"
          className={buttonVariants({ variant: "outline", size: "md" })}
        >
          <span>Explore All Events</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10">
        {loading ? (
          <EventsGridSkeleton count={6} />
        ) : error ? (
          <div className="surface-card rounded-2xl p-10 text-center">
            <CalendarX2 className="mx-auto h-10 w-10 text-stone-400" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              Unable to reach the events server
            </h3>
            <p className="mt-1.5 text-sm text-stone-600">
              {error}
            </p>
          </div>
        ) : events.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center">
            <CalendarX2 className="mx-auto h-10 w-10 text-teal-700" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              No upcoming events scheduled yet
            </h3>
            <p className="mt-1.5 text-sm text-stone-600">
              Be the first organizer to launch a social service drive in your area.
            </p>
            <Link
              href="/create-event"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "mt-5",
              })}
            >
              Create First Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
