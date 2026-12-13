import { SkillGlyph } from "@/components/ui/Icon";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <Reveal>
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title={
            <>
              A complete{" "}
              <GradientText>Flutter toolchain</GradientText>.
            </>
          }
          description="From architecture and state management to native integrations, backend services, and store release."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={Math.min(index * 0.03, 0.24)}
            className="h-full"
          >
            <div className="card-surface card-hover flex h-full flex-col rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <SkillGlyph name={group.icon} className="size-5" />
                </span>
                <h3 className="font-display text-sm font-semibold leading-snug text-foreground">
                  {group.title}
                </h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] leading-relaxed text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
