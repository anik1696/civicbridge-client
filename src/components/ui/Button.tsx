import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-[#ea580c] text-white shadow-[0_6px_18px_-6px_rgba(234,88,12,0.5)] hover:bg-[#c2410c]",
        secondary:
          "bg-[#0f172a] text-white shadow-sm hover:bg-[#1e293b]",
        outline:
          "border border-slate-300 bg-white text-slate-800 shadow-xs hover:border-[#ea580c]/50 hover:bg-orange-50/60 hover:text-[#c2410c]",
        ghost:
          "bg-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900",
        danger:
          "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
      },
      size: {
        sm: "h-9 px-3.5 text-xs sm:text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-6 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
