import Link from "next/link";
import { HandHeart } from "lucide-react";

export function BrandLogo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
        <HandHeart className="h-5 w-5" />
      </span>
      <span>
        Civic<span className="text-teal-700 dark:text-teal-400">Bridge</span>
      </span>
    </Link>
  );
}
