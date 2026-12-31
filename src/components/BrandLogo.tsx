import Link from "next/link";
import { HandHeart } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  tone?: "auto" | "light";
}

export function BrandLogo({ href = "/", tone = "auto" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-xl font-extrabold tracking-tight",
        tone === "light" ? "text-white" : "text-[#0f172a] dark:text-slate-50"
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg shadow-xs",
          tone === "light"
            ? "bg-[#ea580c] text-white"
            : "bg-[#ea580c] text-white"
        )}
      >
        <HandHeart className="h-5 w-5" />
      </span>
      <span>CivicBridge</span>
    </Link>
  );
}
