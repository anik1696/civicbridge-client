import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  Compass,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { RecentEventsSection } from "@/components/home/RecentEventsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { buttonVariants } from "@/components/ui/Button";

const FEATURES = [
  {
    icon: CalendarPlus,
    title: "Post local events",
    description:
      "Share cleanups, tree plantings, clothing drives, or study camps with the exact date, area, and meeting details.",
  },
  {
    icon: Users,
    title: "Join with one click",
    description:
      "Check event details anytime. Sign in when you are ready to join and keep your upcoming dates in one list.",
  },
  {
    icon: ShieldCheck,
    title: "Manage your own posts",
    description:
      "Only the person who created an event can edit its schedule or delete it from the dashboard.",
  },
  {
    icon: Compass,
    title: "Focus on real neighborhoods",
    description:
      "Filter by cause and search by area to find practical volunteer work across Dhaka and nearby communities.",
  },
];

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    tag: "Donation",
    caption: "Winter Clothing Aid — Mirpur 10",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
    tag: "Plantation",
    caption: "Sapling Plantation — Uttara",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80",
    tag: "Cleanup",
    caption: "Lakeside Cleanup — Dhanmondi",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    tag: "Relief",
    caption: "Blanket Drive — Mohammadpur",
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    tag: "Education",
    caption: "Weekend Reading Circle — Korail",
  },
  {
    src: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=900&q=80",
    tag: "Food Drive",
    caption: "Meal Box Distribution — Farmgate",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c] dark:text-sky-400">
              Dhaka Community Events
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0f172a] dark:text-slate-50 sm:text-5xl">
              Find and join local{" "}
              <span className="text-[#ea580c] dark:text-orange-400">
                social service events
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
              A simple place for neighbors to organize weekend cleanups, winter
              blanket drives, tree plantations, and school book camps around the
              city.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/upcoming-events"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <span>Browse Upcoming Events</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/create-event"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Create an Event
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div>
                <p className="font-display text-2xl font-extrabold text-[#0f172a] dark:text-slate-50">
                  32
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Drives hosted
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#0f172a] dark:text-slate-50">
                  410+
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Local volunteers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#0f172a] dark:text-slate-50">
                  8
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Areas in Dhaka
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700">
              <img
                src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80"
                alt="Smiling children supported during a local community drive"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-5 py-3.5 text-sm">
                <p className="truncate font-semibold text-[#0f172a]">
                  Next drive: Winter Clothes Distribution, Mirpur 10
                </p>
                <Link
                  href="/upcoming-events"
                  className="shrink-0 whitespace-nowrap font-bold text-[#ea580c] hover:underline"
                >
                  View all &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="surface-muted border-b border-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How it works"
            title="Simple tools for organizing together"
            description="Create a listing, invite neighbors, and keep track of every drive you plan to attend."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="surface-card flex h-full flex-col rounded-xl p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-[#ea580c]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0f172a]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Upcoming Events (Dynamic - 6 events via MongoDB .limit(6)) */}
      <RecentEventsSection />

      {/* Community Service Gallery (Static) */}
      <section className="surface-muted border-y border-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Photo gallery"
            title="Recent community work"
            description="Photos from past cleanups, clothing drives, sapling plantings, and reading camps."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.caption}
                className="group relative overflow-hidden rounded-xl bg-slate-900 shadow-sm"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-300">
                    {item.tag}
                  </span>
                  <p className="mt-0.5 font-display text-base font-bold leading-snug">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <div className="pt-20">
        <NewsletterSection />
      </div>
    </div>
  );
}
