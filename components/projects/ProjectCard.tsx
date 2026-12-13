import {
  BarChart3,
  Building2,
  Layers,
  MessagesSquare,
  Play,
  QrCode,
  type LucideIcon,
} from "lucide-react";

import type { Project, ProjectAccent } from "@/data/projects";
import { cn } from "@/lib/utils";

const projectIcons: Record<string, LucideIcon> = {
  ebs: Building2,
  insightdb: BarChart3,
  bsti: QrCode,
  aegis: MessagesSquare,
};

const accents: Record<
  ProjectAccent,
  { panel: string; icon: string; glow: string }
> = {
  violet: {
    panel:
      "bg-gradient-to-br from-violet-500/25 via-[#0d0a19] to-[#0b0814]",
    icon: "border-violet-300/25 bg-violet-500/15 text-violet-100",
    glow: "bg-violet-500/25",
  },
  fuchsia: {
    panel:
      "bg-gradient-to-br from-fuchsia-500/20 via-[#0d0a19] to-[#0b0814]",
    icon: "border-fuchsia-300/25 bg-fuchsia-500/15 text-fuchsia-100",
    glow: "bg-fuchsia-500/25",
  },
  indigo: {
    panel:
      "bg-gradient-to-br from-indigo-500/25 via-[#0d0a19] to-[#0b0814]",
    icon: "border-indigo-300/25 bg-indigo-500/15 text-indigo-100",
    glow: "bg-indigo-500/25",
  },
  purple: {
    panel:
      "bg-gradient-to-br from-purple-500/25 via-[#0d0a19] to-[#0b0814]",
    icon: "border-purple-300/25 bg-purple-500/15 text-purple-100",
    glow: "bg-purple-500/25",
  },
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = projectIcons[project.slug] ?? Layers;
  const accent = accents[project.accent];

  return (
    <article className="card-surface card-hover group relative overflow-hidden rounded-3xl">
      <div className="grid md:grid-cols-[0.82fr_1.18fr]">
        <div
          className={cn(
            "relative flex min-h-[220px] flex-col justify-between overflow-hidden border-b border-white/[0.06] p-6 md:border-b-0 md:border-r",
            accent.panel,
          )}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid-fade opacity-30"
          />

          <div className="relative flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur">
              {project.category}
            </span>
            <span className="font-display text-4xl font-bold text-white/10">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="relative my-8 grid place-items-center">
            <div
              aria-hidden="true"
              className={cn(
                "absolute size-32 rounded-full blur-2xl",
                accent.glow,
              )}
            />
            <div
              className={cn(
                "relative grid size-20 place-items-center rounded-2xl border shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]",
                accent.icon,
              )}
            >
              <Icon aria-hidden="true" className="size-9" />
            </div>
          </div>

          <div className="relative flex items-center gap-2">
            {project.platform ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] font-medium text-white/75 backdrop-blur">
                <Play
                  aria-hidden="true"
                  className="size-2.5 fill-current text-emerald-300"
                />
                {project.platform}
              </span>
            ) : null}
            <span className="truncate text-[11px] text-white/45">
              {project.tech.slice(0, 3).join(" · ")}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-violet-200">
            {project.subtitle}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="mt-5 grid gap-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
