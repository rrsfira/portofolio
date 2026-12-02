"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = ["About", "Skills", "Projects", "Experience"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();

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

  useEffect(() => {
    const sectionIds = [
      "home",
      ...links.map((link) => link.toLowerCase()),
      "contact",
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const background = useTransform(scrollY, [0, 90], [
    isLightTheme ? "rgb(255 255 255 / 0.6)" : "rgb(8 12 24 / 0.38)",
    isLightTheme ? "rgb(255 255 255 / 0.88)" : "rgb(7 10 20 / 0.78)",
  ]);

  const border = useTransform(scrollY, [0, 90], [
    isLightTheme ? "rgb(148 163 184 / 0.28)" : "rgb(255 255 255 / 0.08)",
    isLightTheme ? "rgb(148 163 184 / 0.45)" : "rgb(255 255 255 / 0.14)",
  ]);

  const navLinkClass = isLightTheme
    ? "text-slate-600 hover:text-slate-950"
    : "text-slate-300/80 hover:text-white";

  const mobilePanelClass = isLightTheme
    ? "border-slate-200/90 bg-white/95 text-slate-800 shadow-xl"
    : "border-white/10 bg-[#080d1a]/95 text-white shadow-2xl";

  const mobileLinkClass = isLightTheme
    ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
    : "text-slate-200/85 hover:bg-white/[0.06] hover:text-white";

  const allNavItems = ["Home", ...links];

  return (
    <motion.header
      style={{ backgroundColor: background, borderColor: border }}
      className="fixed left-1/2 top-4 z-40 w-[min(1120px,calc(100%-24px))] -translate-x-1/2 rounded-3xl border px-4 py-2.5 shadow-[0_12px_40px_rgb(0_0_0/0.18)] backdrop-blur-2xl transition-colors md:rounded-full md:px-5"
    >
      <nav
        className="flex items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className={`focus-ring rounded-full px-1 py-0.5 text-base font-bold tracking-tight ${
            isLightTheme ? "text-slate-900" : "text-white"
          }`}
        >
          {profile.name.split(" ").slice(-1)[0]}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {allNavItems.map((link) => {
            const id = link.toLowerCase();
            const isActive = activeSection === id;

            return (
              <a
                key={link}
                href={`#${id}`}
                className={`focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-slate-950" : navLinkClass
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_0_24px_rgb(var(--accent)/0.35)]"
                  />
                ) : null}
                {link}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className={`focus-ring hidden rounded-full border px-4 py-2 text-sm font-semibold transition md:inline-flex ${
            activeSection === "contact"
              ? "border-accent bg-accent text-slate-950 shadow-[0_0_24px_rgb(var(--accent)/0.35)]"
              : isLightTheme
                ? "border-accent/40 bg-accent/10 text-slate-900 hover:bg-accent hover:text-slate-950"
                : "border-accent/35 bg-accent/10 text-accent hover:bg-accent hover:text-slate-950"
          }`}
        >
          Get in touch
        </a>

        <button
          type="button"
          className={`focus-ring grid h-10 w-10 place-items-center rounded-full border transition md:hidden ${
            isLightTheme
              ? "border-slate-200 bg-white/70 text-slate-800 hover:border-accent/50"
              : "border-white/12 bg-white/[0.04] text-white hover:border-accent/50"
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`mt-3 grid gap-1 rounded-2xl border p-2 md:hidden ${mobilePanelClass}`}
          >
            {allNavItems.map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={link}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-accent text-slate-950 font-semibold"
                      : mobileLinkClass
                  }`}
                >
                  {link}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className={`mt-1 rounded-xl border px-4 py-2.5 text-center text-sm font-semibold transition ${
                activeSection === "contact"
                  ? "border-accent bg-accent text-slate-950"
                  : isLightTheme
                    ? "border-accent/40 bg-accent/10 text-slate-900"
                    : "border-accent/35 bg-accent/10 text-accent"
              }`}
            >
              Get in touch
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
