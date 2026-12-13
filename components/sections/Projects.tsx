import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <Reveal>
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title={
            <>
              Selected <GradientText>production work</GradientText>.
            </>
          }
          description="Four applications spanning enterprise CRM, business intelligence, public product verification, and real-time chat."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-10">
        <ProjectsGrid />
      </Reveal>
    </Section>
  );
}
