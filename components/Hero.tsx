"use client";

import { ArrowRight, Download, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ProfileCard } from "@/components/ProfileCard";
import { profile } from "@/lib/data";

const skills = [
  "Fullstack Web Developer",
  "UI/UX Designer",
  "Data Analyst",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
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
      className="section-shell relative flex min-h-0 flex-col gap-6 pb-10 pt-20 sm:min-h-[calc(100vh-5rem)] sm:gap-8 sm:pb-12 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pt-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="order-2 max-w-2xl lg:order-1 lg:-mt-8"
      >
        {/* Status Badge */}
        <motion.div
          variants={itemVariants}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/15 bg-surface/[0.06] px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.8)]" />
          </span>
          <span>{profile.location} · Open to selected work</span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.34em] text-accent"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { rotate: [0, 14, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
          Hello, I&apos;m
        </motion.p>

        {/* NAME */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]"
        >
          {profile.name}
        </motion.h1>

        {/* SKILL TYPEWRITER */}
        <motion.div
          variants={itemVariants}
          className="mt-4 flex min-h-[2rem] items-center sm:mt-5 sm:min-h-[2.5rem]"
        >
          <p className="text-lg font-semibold leading-tight text-accent sm:text-2xl lg:text-3xl">
            {displayedSkill}
            <span
              className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-accent align-[-0.08em]"
              aria-hidden="true"
            />
          </p>
        </motion.div>

        {/* BIO */}
        <motion.p
          variants={itemVariants}
          className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base"
        >
          {profile.bio}
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <motion.a
            href="#projects"
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="focus-ring group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.3)]"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative">View Projects</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href="/CV%20Shafira%20TERBARU%202026.pdf"
            download="CV Shafira TERBARU 2026.pdf"
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="focus-ring glass group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/55 hover:text-accent"
          >
            <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            Download Resume
          </motion.a>
        </motion.div>
      </motion.div>

      {/* PROFILE CARD */}
      <div className="relative order-1 flex justify-center lg:order-2 lg:-mt-16 lg:justify-end">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.55, 0.9, 0.55],
                }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 26 }}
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
