"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ProjectsGrid() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const reduceMotion = useReducedMotion();

  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((item) => {
          const isActive = category === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                isActive
                  ? "border-violet-300/30 bg-violet-500/20 text-violet-100 shadow-[0_0_24px_-10px_rgba(139,92,246,0.9)]"
                  : "border-white/10 bg-white/[0.03] text-muted hover:border-violet-300/20 hover:text-foreground",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {filteredProjects.length} of {projects.length} projects.
      </p>

      <motion.div layout={!reduceMotion} className="mt-8 grid gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: -8 }
              }
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
