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
        <div className="h-6 w-40 animate-pulse rounded-full bg-stone-200" />
        <div className="aspect-[16/8] w-full animate-pulse rounded-[28px] bg-stone-200" />
        <div className="h-9 w-2/3 animate-pulse rounded-xl bg-stone-200" />
        <div className="h-28 w-full animate-pulse rounded-2xl bg-stone-200" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="surface-card rounded-[28px] p-12">
          <h1 className="font-display text-2xl font-extrabold text-[#0f172a]">
            Event Unavailable
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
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
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-[#0f172a] shadow-xs transition hover:border-[#ea580c]/40 hover:text-[#ea580c]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Upcoming Events</span>
      </Link>

      <article className="surface-card mt-6 overflow-hidden rounded-[28px]">
        <div className="relative aspect-[16/8] w-full bg-stone-200">
          <img
            src={event.thumbnailUrl}
            alt={event.title}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#ea580c] shadow-md">
            {event.eventType}
          </span>
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-stone-200/80 pb-7 md:flex-row md:items-start">
            <div className="space-y-3.5">
              <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-3xl">
                {event.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#475569] sm:text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2f6] px-3.5 py-1.5">
                  <Calendar className="h-4 w-4 text-[#ea580c]" />
                  {formatEventDate(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2f6] px-3.5 py-1.5">
                  <MapPin className="h-4 w-4 text-[#0369a1]" />
                  {event.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1.5 text-[#ea580c]">
                  <Users className="h-4 w-4" />
                  {event.participantCount ?? 0} joined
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
              <h2 className="font-display text-lg font-extrabold text-[#0f172a]">
                About this initiative
              </h2>
              <p className="whitespace-pre-line text-base leading-relaxed text-[#475569]">
                {event.description}
              </p>
            </div>

            <aside className="surface-muted rounded-2xl p-5 lg:col-span-4 space-y-4">
              <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#ea580c]">
                Organized By
              </h3>
              <div className="flex items-center gap-3">
                <img
                  src={
                    event.creatorImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      event.creatorName || "Organizer"
                    )}&background=0f172a&color=fff`
                  }
                  alt={event.creatorName}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#0f172a]">
                    {event.creatorName}
                  </p>
                  <p className="truncate text-xs text-[#475569]">
                    {event.creatorEmail}
                  </p>
                </div>
              </div>
              {!session?.user ? (
                <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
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
