import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { RecentEventsSection } from "@/components/home/RecentEventsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { buttonVariants } from "@/components/ui/Button";

const FEATURES = [
  {
    icon: CalendarPlus,
    title: "Launch Local Drives",
    description:
      "Publish cleanup, plantation, donation, or literacy events with future-date safeguards and instant community visibility.",
  },
  {
    icon: Users,
    title: "One-Click Participation",
    description:
      "Volunteers can inspect event details publicly and RSVP securely once signed in, tracking every joined event by date.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Organizer Control",
    description:
      "JWT-protected APIs ensure only the original creator can update schedules or remove events from their dashboard.",
  },
  {
    icon: Leaf,
    title: "Built for Measurable Impact",
    description:
      "Filter drives by cause, monitor participant counts, and coordinate neighborhood efforts from Mirpur to Mohammadpur.",
  },
];

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
    caption: "Winter Clothing Aid — Mirpur 10",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
    caption: "Community Sapling Drive — Uttara",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80",
    caption: "Lakeside Plastic Cleanup — Dhanmondi",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    caption: "Blanket Relief Team — Mohammadpur",
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    caption: "Weekend Youth Literacy — Banani",
  },
  {
    src: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=900&q=80",
    caption: "Community Meal Distribution — Farmgate",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-stone-200/80">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-900">
              <Sparkles className="h-3.5 w-3.5" />
              Community-Driven Social Action
            </span>

            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-stone-900 sm:text-5xl">
              Turn neighborhood care into{" "}
              <span className="text-teal-700">
                organized local impact
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              CivicBridge empowers citizens to launch, discover, and join social
              development events—from winter blanket distributions in Mohammadpur
              to lakeside cleanups and urban tree plantations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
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
                Organize a Drive
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-stone-200 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-stone-900">
                  140+
                </p>
                <p className="text-xs text-stone-500">
                  Local Drives Hosted
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-stone-900">
                  4,800+
                </p>
                <p className="text-xs text-stone-500">
                  Active Volunteers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-stone-900">
                  24
                </p>
                <p className="text-xs text-stone-500">
                  City Neighborhoods
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-stone-200 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80"
                  alt="Volunteers collaborating during a community service event"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>

              <div className="surface-card mt-4 flex items-center justify-between gap-4 rounded-2xl p-4 shadow-md sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">
                      Winter Clothes Distribution
                    </p>
                    <p className="flex items-center gap-1 text-xs text-stone-500">
                      <MapPin className="h-3 w-3" />
                      Mirpur 10, Dhaka &bull; Open for Volunteers
                    </p>
                  </div>
                </div>
                <Link
                  href="/upcoming-events"
                  className="shrink-0 text-xs font-semibold text-teal-700 hover:underline"
                >
                  Join now &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="surface-muted border-b border-stone-200/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why CivicBridge"
            title="Designed for effortless civic coordination"
            description="Everything organizers and volunteers need to schedule verified initiatives, manage participation, and build stronger local communities."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="surface-card flex h-full flex-col rounded-2xl p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-stone-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600">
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
      <section className="surface-muted border-y border-stone-200/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Community Moments"
            title="Action across neighborhoods"
            description="Snapshots from volunteer cleanups, sapling drives, winter relief camps, and youth education circles."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.caption}
                className="surface-card group overflow-hidden rounded-2xl shadow-xs"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-stone-700">
                  {item.caption}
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
