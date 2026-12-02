"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { experiences } from "@/lib/data";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 40%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      id="experience"
      className="section-shell py-16 sm:py-20 lg:py-24"
    >
      <SectionTitle
        eyebrow="Experience"
        title="Experience that shaped how I build."
      />
      <div ref={ref} className="relative">
        <div
          className="absolute left-3 top-2 bottom-2 w-px bg-border/15 md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        />
        <motion.div
          className="absolute left-3 top-2 bottom-2 w-px origin-top bg-accent shadow-[0_0_22px_rgb(var(--accent)/0.7)] md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY }}
          aria-hidden="true"
        />

        <div className="grid gap-8 sm:gap-10">
          {experiences.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={`${item.year}-${item.title}`}
                className="relative grid md:grid-cols-2 md:items-start"
              >
                {/* Timeline node */}
                <span
                  className="absolute left-3 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_20px_rgb(var(--accent)/0.75)] md:left-1/2"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <motion.article
                  initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`pl-10 md:pl-0 ${
                    isLeft
                      ? "md:col-start-1 md:pr-12 md:text-right"
                      : "md:col-start-2 md:pl-12"
                  }`}
                >
                  <div className="glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/45 sm:p-6">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {item.year}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {item.organization}
                    </p>
                    <p className="mt-3.5 text-sm leading-7 text-muted sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
