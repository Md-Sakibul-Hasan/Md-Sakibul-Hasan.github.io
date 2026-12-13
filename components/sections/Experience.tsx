import { Briefcase } from "lucide-react";

import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" aria-labelledby="experience-heading">
      <Reveal>
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title={
            <>
              Building enterprise apps in{" "}
              <GradientText>production</GradientText>.
            </>
          }
          description="2.5+ years at Business Automation, from Flutter intern to Flutter Developer."
        />
      </Reveal>

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-5 top-4 hidden w-px bg-gradient-to-b from-violet-400/40 via-violet-400/15 to-transparent sm:block"
        />

        <ol className="grid gap-6">
          {experience.map((item, index) => (
            <li key={`${item.role}-${item.period}`} className="relative sm:pl-16">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 hidden size-10 place-items-center rounded-xl border border-violet-400/25 bg-[#0c0916] text-violet-300 shadow-[0_0_24px_-8px_rgba(139,92,246,0.9)] sm:grid"
              >
                <Briefcase className="size-4" />
              </span>

              <Reveal delay={Math.min(index * 0.08, 0.2)}>
                <article className="card-surface card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violet-200">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted">
                        {item.period}
                      </span>
                      {item.current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          Current
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
