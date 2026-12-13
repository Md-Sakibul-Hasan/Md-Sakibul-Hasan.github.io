import {
  ArrowRight,
  Briefcase,
  CircleCheck,
  Cloud,
  Code2,
  Database,
  Download,
  MapPin,
  Smartphone,
} from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import {
  heroTechnologies,
  profile,
  stats,
} from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div>
          <Reveal>
            <Badge>
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-300 to-fuchsia-400" />
              {profile.role} · 2.5+ years
            </Badge>
          </Reveal>

          <Reveal delay={0.06}>
            <h1
              id="hero-title"
              className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              {profile.firstName}{" "}
              <span className="text-gradient">{profile.lastName}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {profile.headline}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Flutter Developer with 2.5+ years of experience building
              scalable, high-performance mobile applications using Flutter,
              Firebase, and RESTful APIs — with PHP/Laravel backend
              experience and app store releases on Google Play and the App
              Store.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects">
                View projects
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink
                href={profile.resumeUrl}
                download
                variant="secondary"
              >
                <Download aria-hidden="true" className="size-4" />
                Download résumé
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
              {heroTechnologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.36}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2} y={32} className="relative">
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-transparent blur-2xl"
            />

            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 shadow-[0_40px_120px_-50px_rgba(88,28,135,0.9)]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                  Profile
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Flutter Developer
                </span>
              </div>

              <div className="relative mx-auto mt-8 w-full max-w-[13.5rem]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-500/30 via-fuchsia-500/15 to-transparent blur-2xl"
                />

                <div className="relative rounded-[1.75rem] border border-white/15 bg-white/5 p-1.5 shadow-[0_0_70px_-20px_rgba(139,92,246,0.95)]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-[#0c0916]">
                    <Image
                      src={profile.avatarUrl}
                      alt={`Portrait of ${profile.name}`}
                      width={377}
                      height={543}
                      preload
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 216px, 60vw"
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0c0916]/50 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/15"
                    />
                  </div>
                </div>

                <span className="absolute -right-3 top-6 grid size-10 place-items-center rounded-xl border border-white/10 bg-[#0c0916] text-violet-300 shadow-lg animate-float">
                  <Smartphone aria-hidden="true" className="size-5" />
                </span>
                <span className="absolute -left-3 bottom-16 grid size-10 place-items-center rounded-xl border border-white/10 bg-[#0c0916] text-fuchsia-300 shadow-lg animate-float-slow">
                  <Cloud aria-hidden="true" className="size-5" />
                </span>
                <span className="absolute -bottom-3 right-8 grid size-9 place-items-center rounded-xl border border-white/10 bg-[#0c0916] text-indigo-300 shadow-lg animate-float">
                  <Database aria-hidden="true" className="size-4" />
                </span>
              </div>

              <div className="mt-8 text-center">
                <p className="font-display text-lg font-semibold text-foreground">
                  {profile.name}
                </p>
                <p className="mt-1 text-sm text-muted">{profile.role}</p>
              </div>

              <ul className="mt-6 grid gap-2.5 text-sm">
                <li className="flex items-center gap-2.5 text-muted">
                  <MapPin
                    aria-hidden="true"
                    className="size-4 shrink-0 text-violet-300"
                  />
                  {profile.location}
                </li>
                <li className="flex items-center gap-2.5 text-muted">
                  <Briefcase
                    aria-hidden="true"
                    className="size-4 shrink-0 text-violet-300"
                  />
                  2.5+ years of experience
                </li>
                <li className="flex items-center gap-2.5 text-muted">
                  <CircleCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-violet-300"
                  />
                  Google Play Store &amp; Apple App Store
                </li>
              </ul>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 text-xs leading-relaxed text-muted">
                <Code2
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-fuchsia-300"
                />
                Translating Figma designs into clean, responsive Flutter UI.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
