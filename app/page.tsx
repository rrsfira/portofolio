"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CustomCursor } from "@/components/CustomCursor";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { ThemeSwitcher, themes } from "@/components/ThemeSwitcher";
import { profile } from "@/lib/data";

export default function Home() {
  const [theme, setTheme] = useState(themes[0]);
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", theme.rgb);
    document.documentElement.style.setProperty("--accent-glow", theme.rgb);
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }, [theme, mode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative z-10 min-h-screen">
      {/* Top scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollScaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-accent/60 via-accent to-white/80 shadow-[0_0_12px_rgb(var(--accent)/0.7)]"
      />

      <div className="noise" aria-hidden="true" />
      <CustomCursor />
      <Navbar />
      <ThemeSwitcher
        selected={theme}
        onChange={setTheme}
        mode={mode}
        onModeChange={setMode}
      />

      <AnimatePresence>
        {showScrollTop ? (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className={`focus-ring fixed bottom-20 right-3 z-50 grid h-11 w-11 place-items-center rounded-full border shadow-2xl backdrop-blur-xl transition-colors sm:bottom-24 sm:right-5 ${
              mode === "dark"
                ? "border-white/10 bg-black/55 text-white hover:border-accent/50 hover:text-accent"
                : "border-slate-200/80 bg-white/85 text-slate-800 hover:border-accent/50 hover:text-accent"
            }`}
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <Hero />
      <div className="section-divider" aria-hidden="true" />
      <About />
      <div className="section-divider" aria-hidden="true" />
      <Skills />
      <div className="section-divider" aria-hidden="true" />
      <Projects />
      <div className="section-divider" aria-hidden="true" />
      <Experience />
      <div className="section-divider" aria-hidden="true" />
      <Contact />

      <footer className="section-shell border-t border-border/10 py-8 text-xs text-muted">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-foreground">{profile.name}</span>
            . All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="transition hover:text-accent">
              Home
            </a>
            <a href="#about" className="transition hover:text-accent">
              About
            </a>
            <a href="#skills" className="transition hover:text-accent">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-accent">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-accent">
              Experience
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
