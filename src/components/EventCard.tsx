import Link from "next/link";
import { Calendar, MapPin, ArrowRight, Users } from "lucide-react";
import type { SocialEvent } from "@/types/event";
import { formatEventDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";

const TYPE_BADGE_STYLES: Record<string, string> = {
  Cleanup: "bg-emerald-100 text-emerald-800",
  Plantation: "bg-lime-100 text-lime-800",
  Donation: "bg-amber-100 text-amber-800",
  Education: "bg-sky-100 text-sky-800",
  Healthcare: "bg-rose-100 text-rose-800",
  "Food Drive": "bg-orange-100 text-orange-800",
};

export function EventCard({ event }: { event: SocialEvent }) {
  const badgeStyle =
    TYPE_BADGE_STYLES[event.eventType] ||
    "bg-teal-100 text-teal-800";

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span
          className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${badgeStyle}`}
        >
          {event.eventType}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-teal-700" />
            {formatEventDate(event.eventDate)}
          </span>
          {typeof event.participantCount === "number" ? (
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-amber-600" />
              {event.participantCount} joined
            </span>
          ) : null}
        </div>

        <h3 className="font-display line-clamp-2 text-lg font-semibold leading-snug text-stone-900">
          {event.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {event.description}
        </p>

        <div className="mt-4 flex items-center gap-1.5 text-sm text-stone-600">
          <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
          <span className="truncate">{event.location}</span>
        </div>

        <div className="mt-auto pt-5">
          <Link
            href={`/events/${event._id}`}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "w-full justify-between",
            })}
          >
            <span>View Event</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
