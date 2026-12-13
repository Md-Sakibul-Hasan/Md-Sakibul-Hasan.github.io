import { ArrowUp, Download } from "lucide-react";

import { ContactGlyph } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { contactLinks, navItems, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#08060f]/80">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {profile.headline}
            </p>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100 transition-colors hover:border-violet-300/40 hover:bg-violet-500/20"
            >
              <Download aria-hidden="true" className="size-4" />
              Download résumé
            </a>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Navigate
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Contact
            </h3>
            <ul className="mt-4 grid min-w-0 gap-3 text-sm">
              {contactLinks.map((link) => {
                const content = (
                  <>
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-violet-200">
                      <ContactGlyph name={link.icon} className="size-4" />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-muted/70">
                        {link.label}
                      </span>
                      <span className="break-words leading-snug text-foreground/90">
                        {link.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={link.label} className="min-w-0">
                    {link.href ? (
                      <a
                        href={link.href}
                        className="flex min-w-0 items-start gap-3 transition-colors hover:text-foreground"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex min-w-0 items-start gap-3">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {profile.name}. Built with Next.js, Tailwind CSS, and Framer
            Motion.
          </p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 transition-colors hover:border-violet-300/30 hover:text-foreground"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
