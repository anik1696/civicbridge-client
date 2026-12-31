import Link from "next/link";
import { Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="surface-card w-full rounded-2xl p-10 sm:p-14">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#ea580c]">
          <Compass className="h-7 w-7" />
        </span>
        <p className="mt-5 font-display text-sm font-bold uppercase tracking-widest text-[#c2410c]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0f172a]">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#475569]">
          The page or event you are looking for does not exist or may have been
          removed by its organizer.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Back to Home
          </Link>
          <Link
            href="/upcoming-events"
            className={buttonVariants({ variant: "outline", size: "md" })}
          >
            Browse Upcoming Events
          </Link>
        </div>
      </div>
    </div>
  );
}
