import Link from "next/link";
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f3f1eb] text-stone-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-stone-600">
              A community-driven social development platform connecting local
              volunteers, organizers, and neighbors for meaningful civic action.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow CivicBridge on X"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition hover:border-teal-700 hover:text-teal-700"
              >
                <XBrandIcon className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow CivicBridge on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition hover:border-teal-700 hover:text-teal-700"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow CivicBridge on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition hover:border-teal-700 hover:text-teal-700"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow CivicBridge on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 transition hover:border-teal-700 hover:text-teal-700"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-900">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-teal-700">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/upcoming-events"
                  className="hover:text-teal-700"
                >
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link
                  href="/create-event"
                  className="hover:text-teal-700"
                >
                  Create an Event
                </Link>
              </li>
              <li>
                <Link
                  href="/joined-events"
                  className="hover:text-teal-700"
                >
                  Joined Events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-900">
              Focus Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Neighborhood Cleanup Drives</li>
              <li>Urban Tree Plantation</li>
              <li>Winter Clothing &amp; Blanket Aid</li>
              <li>Youth Literacy &amp; Health Camps</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-900">
              Community Hub
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <span>Road 12, Dhanmondi, Dhaka 1209, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                <span>hello@civicbridge.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                <span>+880 1700-000148</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-300/70 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} CivicBridge. Built for local community impact.</p>
          <p>Empowering neighborhoods across Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
