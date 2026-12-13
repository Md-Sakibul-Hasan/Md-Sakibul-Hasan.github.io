import { BookOpen, GraduationCap, School } from "lucide-react";

import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/portfolio";

const icons = [GraduationCap, BookOpen, School];

export function Education() {
  return (
    <Section id="education" aria-labelledby="education-heading">
      <Reveal>
        <SectionHeading
          id="education-heading"
          eyebrow="Education"
          title={
            <>
              Academic <GradientText>background</GradientText>.
            </>
          }
          description="Computer science and engineering foundations, followed by higher secondary and secondary education."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {education.map((item, index) => {
          const Icon = icons[index % icons.length];

          return (
            <Reveal
              key={item.degree}
              delay={Math.min(index * 0.06, 0.18)}
              className="h-full"
            >
              <article className="card-surface card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-muted">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-semibold leading-snug text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.institution}</p>

                <p className="mt-auto pt-5 text-xs font-medium uppercase tracking-[0.14em] text-violet-200">
                  {item.grade}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
