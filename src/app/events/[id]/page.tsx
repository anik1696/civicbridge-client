"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  MapPin,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import type { SocialEvent } from "@/types/event";
import { formatEventDate } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/Button";

export default function EventDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = useSession();

  const [event, setEvent] = useState<SocialEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    let active = true;
    setLoading(true);
    api
      .getEventById(params.id)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load event details."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [params?.id, session?.user?.email]);

  async function handleJoinEvent() {
    if (!event) return;

    if (!session?.user) {
      toast.info("Please login to join this event.");
      router.push(`/login?redirect=${encodeURIComponent(`/events/${event._id}`)}`);
      return;
    }

    setJoining(true);
    try {
      await api.joinEvent(event._id);
      setEvent((prev) =>
        prev
          ? {
              ...prev,
              hasJoined: true,
              participantCount: (prev.participantCount || 0) + 1,
            }
          : prev
      );
      toast.success("You have successfully joined this event!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not join this event."
      );
    } finally {
      setJoining(false);
    }
  }

  function handleDownloadCalendar() {
    if (!event) return;
    const start = new Date(event.eventDate);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const toIcsDate = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CivicBridge//Social Development Events//EN",
      "BEGIN:VEVENT",
      `UID:${event._id}@civicbridge.org`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description.replace(/\n/g, " ")}`,
      `LOCATION:${event.location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Calendar invite downloaded.");
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="h-6 w-36 animate-pulse rounded bg-stone-200" />
        <div className="aspect-[16/8] w-full animate-pulse rounded-3xl bg-stone-200" />
        <div className="h-8 w-2/3 animate-pulse rounded bg-stone-200" />
        <div className="h-24 w-full animate-pulse rounded bg-stone-200" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="surface-card rounded-3xl p-10">
          <h1 className="font-display text-2xl font-bold">Event Unavailable</h1>
          <p className="mt-2 text-sm text-stone-600">
            {error || "This event could not be found."}
          </p>
          <Link
            href="/upcoming-events"
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "mt-6",
            })}
          >
            Back to Upcoming Events
          </Link>
        </div>
      </div>
    );
  }

  const isPast = new Date(event.eventDate).getTime() <= Date.now();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/upcoming-events"
        className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-teal-700"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Upcoming Events</span>
      </Link>

      <article className="surface-card mt-6 overflow-hidden rounded-3xl shadow-sm">
        <div className="relative aspect-[16/8] w-full bg-stone-200">
          <img
            src={event.thumbnailUrl}
            alt={event.title}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-5 top-5 rounded-full bg-teal-700 px-4 py-1.5 text-xs font-semibold text-white shadow-md">
            {event.eventType}
          </span>
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-6 md:flex-row md:items-start">
            <div className="space-y-3">
              <h1 className="font-display text-2xl font-bold leading-tight text-stone-900 sm:text-3xl">
                {event.title}
              </h1>

              <div className="flex flex-wrap items-center gap-5 text-sm text-stone-600">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-teal-700" />
                  {formatEventDate(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-teal-700" />
                  {event.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-amber-600" />
                  {event.participantCount ?? 0} volunteers joined
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handleDownloadCalendar}
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Add to Calendar</span>
              </Button>

              {event.hasJoined ? (
                <Button type="button" variant="secondary" size="md" disabled>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Already Joined</span>
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleJoinEvent}
                  disabled={joining || isPast}
                >
                  {isPast
                    ? "Event Passed"
                    : joining
                    ? "Joining..."
                    : "Join Event"}
                </Button>
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <h2 className="font-display text-lg font-semibold text-stone-900">
                About this initiative
              </h2>
              <p className="whitespace-pre-line text-base leading-relaxed text-stone-700">
                {event.description}
              </p>
            </div>

            <aside className="surface-muted rounded-2xl p-5 lg:col-span-4 space-y-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-500">
                Organized By
              </h3>
              <div className="flex items-center gap-3">
                <img
                  src={
                    event.creatorImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      event.creatorName || "Organizer"
                    )}&background=0f766e&color=fff`
                  }
                  alt={event.creatorName}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-stone-900">
                    {event.creatorName}
                  </p>
                  <p className="truncate text-xs text-stone-500">
                    {event.creatorEmail}
                  </p>
                </div>
              </div>
              {!session?.user ? (
                <p className="rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                  Sign in with your account to join this event and track it in
                  your Joined Events dashboard.
                </p>
              ) : null}
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
