import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  onCanvas?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  onCanvas = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-2.5",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-bold uppercase tracking-[0.14em]",
            onCanvas
              ? "text-[#c2410c] dark:text-sky-400"
              : "text-[#c2410c]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "section-heading",
          onCanvas ? "text-[#0f172a] dark:text-slate-50" : "text-[#0f172a]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "text-base leading-relaxed",
            onCanvas
              ? "text-slate-600 dark:text-slate-300"
              : "text-[#475569]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
