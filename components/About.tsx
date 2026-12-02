"use client";

import Image from "next/image";
import {
  Code2,
  GraduationCap,
  Laptop,
  MapPin,
  Trophy,
} from "lucide-react";
import { motion } from "framer-motion";

const statistics = [
  { value: "5+", label: "Experience", icon: Code2 },
  { value: "3.80 / 4.00", label: "GPA", icon: Trophy },
  { value: "Full Stack", label: "Developer", icon: Laptop },
  { value: "Surabaya, Indonesia", label: "Location", icon: MapPin },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 text-foreground sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-accent/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[8%] top-12 h-2 w-2 rounded-full bg-accent shadow-[24px_36px_0_rgb(var(--accent)/0.28),52px_4px_0_rgb(var(--accent)/0.16)]"
        aria-hidden="true"
      />

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.35fr)] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative mx-auto flex min-h-[360px] w-full max-w-[400px] items-end justify-center sm:min-h-[450px] lg:min-h-[510px]"
        >
          <div
            className="absolute bottom-6 h-[78%] w-[84%] rounded-full bg-gradient-to-t from-accent/[0.16] via-accent/[0.06] to-transparent blur-xl"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-6 h-[82%] w-[82%] rounded-full border border-accent/20"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-14 right-[6%] h-28 w-28 rounded-full border border-dashed border-accent/30"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-[20%] left-[6%] h-3 w-3 rounded-full bg-accent shadow-[0_0_16px_rgb(var(--accent)/0.75)]"
            aria-hidden="true"
          />
          <Image
            src="/Graduation_Bouquet_Portrait_with_Railing-removebg-preview.png"
            alt="Shafira in her graduation attire"
            width={410}
            height={520}
            priority={false}
            className="relative z-10 h-auto max-h-[510px] w-full object-contain object-bottom drop-shadow-[0_20px_24px_rgba(0,0,0,0.32)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="min-w-0"
        >
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-accent/80" />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              About Me
            </p>
          </div>

          <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Turning Ideas into Impactful{" "}
            <span className="text-accent">Solutions</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            I am a Full Stack Web Developer with experience in developing web-based applications through academic projects and internship programs. My expertise includes designing user interfaces, managing databases, integrating APIs, as well as performing testing, debugging, and application deployment. I am passionate about learning new technologies, highly adaptable to different work environments, and experienced in collaborating within teams to apply problem-solving skills in the creation of functional, effective, and user-friendly digital solutions.
          </p>

          <div className="glass mt-6 flex items-center gap-4 rounded-2xl p-4 transition duration-300 hover:border-accent/45 sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent ring-1 ring-accent/25">
              <GraduationCap size={24} strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  Bachelor of Information Systems
                </h3>
                <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                  2022 – 2026
                </span>
              </div>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                UPN &quot;Veteran&quot; Jawa Timur
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 sm:gap-4">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.06 }}
                  className="glass group flex items-center gap-3.5 rounded-2xl p-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/45"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent ring-1 ring-accent/20 transition group-hover:bg-accent/20">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-bold leading-tight text-foreground sm:text-lg">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
