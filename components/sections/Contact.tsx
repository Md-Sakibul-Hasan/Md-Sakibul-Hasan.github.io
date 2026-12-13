import { ArrowUpRight, Download, Mail } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { GradientText } from "@/components/ui/GradientText";
import { ContactGlyph } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { contactLinks, profile } from "@/data/portfolio";

export function Contact() {
  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 via-[#100b1e] to-[#0a0713] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-72 rounded-full bg-fuchsia-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-20 size-72 rounded-full bg-violet-500/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-violet-200">
                <span className="size-1.5 rounded-full bg-gradient-to-r from-violet-300 to-fuchsia-400" />
                Contact
              </span>

              <h2
                id="contact-heading"
                className="mt-5 max-w-xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
              >
                Let&apos;s build something{" "}
                <GradientText>great</GradientText>.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                Have a project, role, or idea in mind? Reach out directly by
                email or phone — I&apos;d be glad to connect.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" className="size-4" />
                  Email me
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
            </div>

            <div className="grid min-w-0 gap-3">
              {contactLinks.map((link) => {
                const content = (
                  <>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-200">
                      <ContactGlyph name={link.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-muted/70">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block break-words text-sm font-medium text-foreground/90">
                        {link.value}
                      </span>
                    </span>
                    {link.href ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-auto size-4 shrink-0 text-muted transition-colors group-hover:text-violet-200"
                      />
                    ) : null}
                  </>
                );

                const baseClassName =
                  "flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur transition-colors";

                return link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`group ${baseClassName} hover:border-violet-300/30 hover:bg-white/[0.06]`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={link.label} className={baseClassName}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
