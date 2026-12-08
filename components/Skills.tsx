"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionTitle } from "@/components/SectionTitle";
import { skills } from "@/lib/data";
import { SkillRubiksCube } from "@/components/SkillRubiksCube";

const skillCategories: Record<string, string> = {
  "React.js": "Frontend Library",
  JavaScript: "Programming Language",
  TypeScript: "Programming Language",
  HTML: "Markup Language",
  CSS: "Styling Language",
  "Tailwind CSS": "CSS Framework",
  Git: "Version Control",
  GitHub: "Code Hosting",
  "Next.js": "React Framework",
  Figma: "UI/UX Design",
  "REST API": "Web Services",
  Vite: "Build Tool",
  MySQL: "Database",
  PHP: "Backend Language",
  Prisma: "Database ORM",
  Docker: "Container Platform",
};

const skillDescriptions: Record<string, string> = {
  "React.js":
    "A component-based library for building interactive user interfaces.",
  JavaScript:
    "The programming language behind interactive behavior on the web.",
  TypeScript:
    "Adds static typing to JavaScript for more reliable applications.",
  HTML:
    "Defines the structure and semantic content of web pages.",
  CSS:
    "Creates layouts, responsive interfaces, and visual styling.",
  "Tailwind CSS":
    "A utility-first CSS framework for building custom interfaces.",
  Git:
    "Tracks code changes and supports collaborative development.",
  GitHub:
    "Hosts repositories and supports code review and collaboration.",
  "Next.js":
    "A React framework for full-stack web applications.",
  Figma:
    "A collaborative tool for interface design and prototyping.",
  "REST API":
    "Enables applications to exchange resources over HTTP.",
  Vite:
    "Provides a fast development server and frontend build tooling.",
  MySQL:
    "Stores and queries structured data in a relational database.",
  PHP:
    "A server-side language for dynamic websites and web applications.",
  Prisma:
    "A next-generation ORM for type-safe database queries, schema modeling, and migrations.",
  Docker:
    "Packages applications and dependencies into portable containers.",
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedSkill =
    selectedIndex === null ? null : skills[selectedIndex];

  function handleSelect(index: number) {
    setSelectedIndex((current) => (current === index ? null : index));
  }

  return (
    <section
      id="skills"
      className="section-shell skills-section py-16 sm:py-20 lg:py-24"
    >
      <SectionTitle
        eyebrow="Skills"
        title="My Stack"
        copy="One face at a time — explore the technologies I use to design, build, and ship digital products."
        align="center"
      />

      <div className="skill-rubiks-section -mt-6 sm:-mt-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="skill-rubiks__stage relative"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.15, 1], opacity: [0.55, 0.9, 0.55] }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/14 blur-3xl"
            aria-hidden="true"
          />

          <SkillRubiksCube
            selectedIndex={selectedIndex}
            onSelect={handleSelect}
          />

          <div className="skill-detail-overlay">
            <AnimatePresence mode="wait">
              {selectedSkill && (
                <motion.article
                  key={selectedSkill.name}
                  className="skill-detail"
                  style={
                    {
                      "--detail-accent": selectedSkill.accent,
                    } as React.CSSProperties
                  }
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  aria-live="polite"
                >
                  <motion.div
                    initial={{ rotate: -12, scale: 0.85 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="skill-detail__icon"
                  >
                    {(() => {
                      const Icon = selectedSkill.icon;
                      return <Icon size={28} aria-hidden="true" />;
                    })()}
                  </motion.div>

                  <div className="skill-detail__content">
                    <span className="skill-detail__eyebrow">
                      TECHNOLOGY SELECTED
                    </span>

                    <h3>{selectedSkill.name}</h3>

                    <span className="skill-detail__category">
                      {skillCategories[selectedSkill.name] ?? "Development Tool"}
                    </span>

                    <p>
                      {skillDescriptions[selectedSkill.name] ??
                        `${selectedSkill.name} is part of my development toolkit for building digital experiences.`}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="skill-detail__close"
                    aria-label="Close skill details"
                    onClick={() => setSelectedIndex(null)}
                  >
                    ×
                  </button>
                </motion.article>
              )}
            </AnimatePresence>
          </div>

          <div className="skill-rubiks__status" aria-hidden="true">
            <span className="skill-rubiks__status-dot animate-pulse" />
            <span>Drag To Rotate · Click Tile For Info</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
