"use client";

import { motion } from "framer-motion";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  copy,
  align = "left",
}: SectionTitleProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 max-w-2xl sm:mb-12 ${isCentered ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          {eyebrow}
        </p>
        {isCentered ? (
          <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
        ) : null}
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{copy}</p>
      ) : null}
    </motion.div>
  );
}
