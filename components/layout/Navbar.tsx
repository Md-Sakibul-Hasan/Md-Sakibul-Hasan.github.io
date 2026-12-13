"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Download, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";

import { Logo } from "@/components/ui/Logo";
import { navItems, profile } from "@/data/portfolio";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const closeMenu = () => {
    setOpen(false);
  };

  const handleMobileNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    closeMenu();
    window.history.replaceState(null, "", href);

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 88;

    window.setTimeout(() => {
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }, 280);
  };
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6">
        <nav
          aria-label="Primary"
          className="glass-panel flex items-center justify-between gap-4 rounded-2xl px-3 py-2.5 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.95)] sm:px-4"
        >
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.href;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-white/[0.06] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100 transition-colors hover:border-violet-300/40 hover:bg-violet-500/20 sm:inline-flex"
            >
              Get in touch
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close main menu" : "Open main menu"}
              className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-foreground transition-colors hover:bg-white/10 lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <>
              <motion.div
                key="backdrop"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 -z-10 bg-[#06030d]/70 backdrop-blur-sm lg:hidden"
              />
              <motion.div
                key="menu"
                id="mobile-menu"
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="mt-2 overflow-hidden lg:hidden"
              >
                <div className="max-h-[calc(100svh-7rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0713]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl">
                  <nav aria-label="Mobile">
                    <div className="grid gap-1">
                      {navItems.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(event) =>
                            handleMobileNavClick(event, item.href)
                          }
                          className={cn(
                            "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                            active === item.href
                              ? "bg-white/[0.07] text-foreground"
                              : "text-muted hover:bg-white/[0.04] hover:text-foreground",
                          )}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </nav>

                  <div className="mt-4 grid gap-2 border-t border-white/10 pt-4">
                    <a
                      href={`mailto:${profile.email}`}
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      <Mail aria-hidden="true" className="size-4" />
                      {profile.email}
                    </a>
                    <a
                      href={`tel:${profile.phoneHref}`}
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      <Phone aria-hidden="true" className="size-4" />
                      {profile.phone}
                    </a>
                    <a
                      href={profile.resumeUrl}
                      download
                      onClick={closeMenu}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      <Download aria-hidden="true" className="size-4" />
                      Download résumé
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
