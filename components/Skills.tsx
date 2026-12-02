"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  Docker:
    "Packages applications and dependencies into portable containers.",
};

export function Skills() {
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

      <div className="skill-rubiks-section">
        <div className="skill-rubiks__stage glass relative overflow-hidden rounded-3xl p-4 sm:p-6">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-3xl"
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
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  aria-live="polite"
                >
                  <div className="skill-detail__icon">
                    {(() => {
                      const Icon = selectedSkill.icon;
                      return <Icon size={28} aria-hidden="true" />;
                    })()}
                  </div>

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
            <span className="skill-rubiks__status-dot" />
            <span>Drag To Rotate · Click Tile or Tag For Info</span>
          </div>

          {/* Quick-select interactive skill pills */}
          <div
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
            role="list"
            aria-label="Technology list"
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const isSelected = selectedIndex === index;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-pressed={isSelected}
                  className={`focus-ring inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    isSelected
                      ? "border-accent bg-accent text-slate-950 shadow-[0_0_20px_rgb(var(--accent)/0.35)] font-semibold"
                      : "border-border/12 bg-surface/[0.05] text-muted hover:border-accent/45 hover:text-foreground"
                  }`}
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{
                      color: isSelected ? "#020617" : skill.accent,
                    }}
                    aria-hidden="true"
                  />
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
