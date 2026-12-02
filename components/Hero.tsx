"use client";

import { ArrowRight, Download, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ProfileCard } from "@/components/ProfileCard";
import { profile } from "@/lib/data";

const skills = [
  "Fullstack Web Developer",
  "UI/UX Designer",
  "Data Analyst",
];

export function Hero() {
  const [displayedSkill, setDisplayedSkill] = useState("");
  const [skillIndex, setSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentSkill = skills[skillIndex];

    const typewriter = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentSkill.slice(
            0,
            displayedSkill.length + 1
          );

          setDisplayedSkill(nextText);

          if (nextText === currentSkill) {
            setIsDeleting(true);
          }
        } else {
          const nextText = currentSkill.slice(
            0,
            displayedSkill.length - 1
          );

          setDisplayedSkill(nextText);

          if (nextText === "") {
            setIsDeleting(false);
            setSkillIndex((prev) => (prev + 1) % skills.length);
          }
        }
      },
      !isDeleting && displayedSkill === currentSkill
        ? 1800
        : isDeleting
          ? 60
          : 100
    );

    return () => window.clearTimeout(typewriter);
  }, [displayedSkill, isDeleting, skillIndex]);

  return (
    <section
      id="home"
      className="section-shell relative flex min-h-0 flex-col gap-6 pb-12 pt-24 sm:min-h-[calc(100vh-4rem)] sm:gap-10 sm:pb-14 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="order-2 max-w-2xl lg:order-1"
      >
        {/* Status Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/15 bg-surface/[0.06] px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.8)]" />
          <span>{profile.location} · Open to selected work</span>
        </div>

        {/* Greeting */}
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.34em] text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Hello, I&apos;m
        </p>

        {/* NAME */}
        <h1 className="text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]">
          {profile.name}
        </h1>

        {/* SKILL TYPEWRITER */}
        <div className="mt-4 flex min-h-[2rem] items-center sm:mt-5 sm:min-h-[2.5rem]">
          <p className="text-lg font-semibold leading-tight text-accent sm:text-2xl lg:text-3xl">
            {displayedSkill}
            <span
              className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-accent align-[-0.08em]"
              aria-hidden="true"
            />
          </p>
        </div>

        {/* BIO */}
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base">
          {profile.bio}
        </p>

        {/* BUTTONS */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="focus-ring group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.3)] transition hover:scale-[1.02] hover:brightness-105"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>

          <a
            href="/CV%20Shafira%20TERBARU%202026.pdf"
            download="CV Shafira TERBARU 2026.pdf"
            className="focus-ring glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-accent/55 hover:text-accent"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      </motion.div>

      {/* PROFILE CARD */}
      <div className="relative order-1 flex justify-center lg:order-2 lg:-mt-16 lg:justify-end">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 95,
            damping: 18,
            delay: 0.16,
          }}
          className="w-full max-w-[330px]"
        >
          <ProfileCard />
        </motion.div>
      </div>
    </section>
  );
}
