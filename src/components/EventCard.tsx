import Link from "next/link";
import { MapPin, ArrowUpRight, Users } from "lucide-react";
import type { SocialEvent } from "@/types/event";
import { buttonVariants } from "@/components/ui/Button";

const TYPE_BADGE_STYLES: Record<string, string> = {
  Cleanup: "bg-sky-50 text-sky-800 border-sky-200",
  Plantation: "bg-indigo-50 text-indigo-800 border-indigo-200",
  Donation: "bg-orange-50 text-orange-800 border-orange-200",
  Education: "bg-blue-50 text-blue-800 border-blue-200",
  Healthcare: "bg-rose-50 text-rose-800 border-rose-200",
  "Food Drive": "bg-amber-50 text-amber-800 border-amber-200",
};

function getDateParts(dateInput: string) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return { month: "TBA", day: "--", year: "" };
  return {
    month: new Intl.DateTimeFormat("en-US", { month: "short" }).format(date).toUpperCase(),
    day: String(date.getDate()).padStart(2, "0"),
    year: String(date.getFullYear()),
  };
}

export function EventCard({ event }: { event: SocialEvent }) {
  const badgeStyle =
    TYPE_BADGE_STYLES[event.eventType] ||
    "bg-slate-100 text-slate-800 border-slate-200";
  const dateParts = getDateParts(event.eventDate);

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-18px_rgba(15,23,42,0.3)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />

        <span
          className={`absolute left-3.5 top-3.5 rounded-md border px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-xs backdrop-blur-sm ${badgeStyle}`}
        >
          {event.eventType}
        </span>

        <div className="absolute right-3.5 top-3.5 flex min-w-[52px] flex-col items-center rounded-lg bg-white px-2.5 py-1.5 text-center shadow-md">
          <span className="text-[10px] font-extrabold tracking-wider text-[#ea580c]">
            {dateParts.month}
          </span>
          <span className="font-display text-lg font-extrabold leading-none text-[#0f172a]">
            {dateParts.day}
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-white">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate drop-shadow-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-300" />
            <span className="truncate">{event.location}</span>
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display line-clamp-2 text-[17px] font-bold leading-snug text-[#0f172a] transition-colors group-hover:text-[#c2410c]">
          {event.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {event.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
          <span className="truncate font-medium text-slate-600">
            By {event.creatorName || "Community Organizer"}
          </span>
          {typeof event.participantCount === "number" ? (
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0369a1]">
              <Users className="h-3.5 w-3.5" />
              {event.participantCount} joined
            </span>
          ) : (
            <span className="shrink-0 font-semibold text-slate-400">
              {dateParts.year}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <Link
            href={`/events/${event._id}`}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "w-full justify-between px-4",
            })}
          >
            <span>View Event</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
