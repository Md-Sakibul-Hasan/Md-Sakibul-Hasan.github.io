import {
  Check,
  GraduationCap,
  MapPin,
  Server,
  Smartphone,
} from "lucide-react";

import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { keyStrengths, profile, quickFacts } from "@/data/portfolio";

const factIcons = [Smartphone, MapPin, GraduationCap, Server];

export function About() {
  return (
    <Section id="about" aria-labelledby="about-heading">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              id="about-heading"
              eyebrow="About me"
              title={
                <>
                  From Flutter UI to{" "}
                  <GradientText>store release</GradientText>.
                </>
              }
              description="A Flutter developer with PHP/Laravel backend experience and a track record of publishing and maintaining production apps."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <h3 className="mt-10 font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
              Key strengths
            </h3>
            <ul className="mt-4 grid gap-3">
              {keyStrengths.map((strength) => (
                <li key={strength} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Check aria-hidden="true" className="size-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {strength}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid content-start gap-4">
          <Reveal delay={0.06}>
            <div className="card-surface rounded-2xl p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
                Quick facts
              </h3>
              <dl className="mt-5 grid gap-4">
                {quickFacts.map((fact, index) => {
                  const Icon = factIcons[index % factIcons.length];
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3 border-b border-white/[0.06] pb-4 last:border-0 last:pb-0"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-muted/70">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-foreground/90">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-transparent p-6">
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 size-24 rounded-full bg-fuchsia-500/20 blur-2xl"
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-violet-200">
                Store experience
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                Published and maintained apps on the Google Play Store and
                Apple App Store — including submissions, updates, and store
                compliance.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
