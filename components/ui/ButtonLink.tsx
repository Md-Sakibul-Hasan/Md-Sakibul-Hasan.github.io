import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_18px_40px_-18px_rgba(139,92,246,0.9)] hover:from-violet-400 hover:to-fuchsia-400",
  secondary:
    "border border-white/10 bg-white/[0.04] text-foreground backdrop-blur hover:border-violet-300/30 hover:bg-white/[0.07]",
  ghost: "text-muted hover:bg-white/[0.05] hover:text-foreground",
} as const;

export function ButtonLink({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
