import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  "aria-labelledby"?: string;
};

export function Section({
  id,
  children,
  className,
  containerClassName,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24 py-20 sm:py-28", className)}
      {...props}
    >
      <div
        className={cn("mx-auto w-full max-w-6xl px-6", containerClassName)}
      >
        {children}
      </div>
    </section>
  );
}
