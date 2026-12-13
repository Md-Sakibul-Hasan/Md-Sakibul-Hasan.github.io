import Image from "next/image";

import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showRole?: boolean;
};

export function Logo({ className, showRole = true }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label={`${profile.name} — back to top`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5 shadow-[0_0_24px_-6px_rgba(139,92,246,0.8)]">
        <Image
          src={profile.avatarUrl}
          alt=""
          width={377}
          height={543}
          loading="eager"
          sizes="40px"
          className="size-full object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          {profile.name}
        </span>
        {showRole ? (
          <span className="text-[11px] text-muted">{profile.role}</span>
        ) : null}
      </span>
    </a>
  );
}
