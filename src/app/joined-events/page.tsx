"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, CalendarCheck, MapPin, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import type { JoinedEventRecord } from "@/types/event";
import { formatEventDate } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SectionHeader } from "@/components/SectionHeader";
import { EventsGridSkeleton } from "@/components/Skeletons";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Button, buttonVariants } from "@/components/ui/Button";

function JoinedEventsContent() {
  const [records, setRecords] = useState<JoinedEventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [leavingRecord, setLeavingRecord] = useState<JoinedEventRecord | null>(
    null
  );
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .getJoinedEvents()
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((err) => {
        toast.error(
          err instanceof Error ? err.message : "Failed to load joined events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleConfirmLeave() {
    if (!leavingRecord) return;
    setLeaving(true);
    try {
      await api.leaveEvent(leavingRecord.eventId);
      setRecords((prev) =>
        prev.filter((item) => item.eventId !== leavingRecord.eventId)
      );
      setLeavingRecord(null);
      toast.success("You have left this event.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not leave this event."
      );
    } finally {
      setLeaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Volunteer Schedule"
        title="Your Joined Events"
        description="Every social service event you have RSVP'd to, sorted chronologically by event date."
        align="left"
      />

      <div className="mt-10">
        {loading ? (
          <EventsGridSkeleton count={3} />
        ) : records.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <CalendarCheck className="mx-auto h-10 w-10 text-teal-700" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              No joined events yet
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Browse upcoming community drives and click &ldquo;Join Event&rdquo;
              to get involved.
            </p>
            <Link
              href="/upcoming-events"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "mt-5",
              })}
            >
              Browse Upcoming Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {records.map((record) => {
              const ev = record.event;
              return (
                <article
                  key={record._id}
                  className="surface-card flex h-full flex-col overflow-hidden rounded-2xl shadow-sm"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={ev.thumbnailUrl}
                      alt={ev.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-semibold text-white">
                      {ev.eventType}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                      <Calendar className="h-3.5 w-3.5 text-teal-700" />
                      <span>{formatEventDate(ev.eventDate)}</span>
                    </div>

                    <h3 className="mt-2 font-display line-clamp-2 text-lg font-semibold text-stone-900">
                      {ev.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-600">
                      <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
                      <span className="truncate">{ev.location}</span>
                    </p>

                    <div className="mt-auto flex items-center gap-2.5 pt-5">
                      <Link
                        href={`/events/${ev._id}`}
                        className={buttonVariants({
                          variant: "primary",
                          size: "sm",
                          className: "flex-1 justify-between",
                        })}
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setLeavingRecord(record)}
                      >
                        Leave
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(leavingRecord)}
        title="Leave Event"
        description={`Are you sure you want to leave "${leavingRecord?.event.title}"? You can rejoin anytime before the event date.`}
        confirmLabel="Leave Event"
        loading={leaving}
        onCancel={() => setLeavingRecord(null)}
        onConfirm={handleConfirmLeave}
      />
    </div>
  );
}

export default function JoinedEventsPage() {
  return (
    <ProtectedRoute>
      <JoinedEventsContent />
    </ProtectedRoute>
  );
}
