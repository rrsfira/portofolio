"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, socials } from "@/lib/data";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const syncTheme = () => {
      setIsLightTheme(document.documentElement.dataset.theme === "light");
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const socialClass = isLightTheme
    ? "border-slate-200 bg-white/90 text-slate-700 hover:border-accent/60 hover:text-accent"
    : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-accent/60 hover:text-accent";

  const fieldClass = isLightTheme
    ? "border-slate-200 bg-white/95 text-slate-900 placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20"
    : "border-white/12 bg-white/[0.05] text-white placeholder:text-slate-400/60 focus:border-accent/70 focus:ring-2 focus:ring-accent/20";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="section-shell py-14 pb-16 sm:py-16 sm:pb-20 lg:py-20 lg:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-12"
      >
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
          aria-hidden="true"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }
          }
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          {/* Left Info Column */}
          <div>
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent/80" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Contact
              </p>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Let&apos;s work together
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
              {profile.statement}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-muted">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>{profile.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="focus-ring group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-accent px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.28)]"
              >
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  aria-hidden="true"
                />
                <Mail className="relative h-4 w-4" />
                <span className="relative">Get in touch</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>

              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={
                      prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }
                    }
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className={`focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-medium transition-colors ${socialClass}`}
                  >
                    <Icon className="h-4 w-4" />
                    {social.label}
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Form Column */}
          <form
            className="space-y-4 rounded-2xl border border-border/10 bg-surface/[0.03] p-5 sm:p-6"
            onSubmit={handleSubmit}
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                required
                className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${fieldClass}`}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                required
                className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition ${fieldClass}`}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    message: event.target.value,
                  }))
                }
                required
                className={`w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none transition ${fieldClass}`}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={
                prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              className="focus-ring group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_32px_rgb(var(--accent)/0.25)]"
            >
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden="true"
              />
              <span className="relative">Send Message</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
