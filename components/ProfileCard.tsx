"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, MapPin, Radio } from "lucide-react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile } from "@/lib/data";

export function ProfileCard() {
  const prefersReducedMotion = useReducedMotion();
  const [isLightTheme, setIsLightTheme] = useState(false);
  const driveFolderLink =
    "https://drive.google.com/drive/folders/1L4knkjeiS5fwBdf6vyirQtg0aolo9QWH?usp=sharing";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(driveFolderLink)}`;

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

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Pendulum swing rotation proportional to horizontal drag
  const swingRotate = useSpring(
    useTransform(dragX, [-260, 0, 260], [15, 0, -15]),
    {
      stiffness: 130,
      damping: 13,
      mass: 0.65,
    }
  );

  const tiltX = useSpring(useTransform(pointerY, [-1, 1], [8, -8]), {
    stiffness: 180,
    damping: 24,
    mass: 0.55,
  });

  const tiltY = useSpring(useTransform(pointerX, [-1, 1], [-10, 10]), {
    stiffness: 180,
    damping: 24,
    mass: 0.55,
  });

  const shadowX = useTransform(pointerX, [-1, 1], [16, -16]);
  const shadowY = useTransform(pointerY, [-1, 1], [26, 16]);

  const highlightX = useTransform(pointerX, [-1, 1], [14, 86]);
  const highlightY = useTransform(pointerY, [-1, 1], [14, 84]);
  const foilAngle = useTransform(pointerX, [-1, 1], [105, 145]);

  const imageX = useSpring(useTransform(pointerX, [-1, 1], [-6, 6]), {
    stiffness: 110,
    damping: 18,
  });

  const imageY = useSpring(useTransform(pointerY, [-1, 1], [-5, 5]), {
    stiffness: 110,
    damping: 18,
  });

  const highlight = useMotionTemplate`
    radial-gradient(
      circle at ${highlightX}% ${highlightY}%,
      rgb(255 255 255 / 0.22),
      rgb(var(--accent) / 0.08) 28%,
      transparent 44%
    ),
    linear-gradient(
      ${foilAngle}deg,
      transparent 28%,
      rgb(var(--accent) / 0.09) 48%,
      rgb(255 255 255 / 0.14) 51%,
      transparent 68%
    )
  `;

  const cardShadow = useMotionTemplate`
    ${shadowX}px ${shadowY}px 55px rgb(0 0 0 / ${isLightTheme ? 0.16 : 0.56}),
    0 0 42px rgb(var(--accent) / 0.18)
  `;

  const cardShellClass = isLightTheme
    ? "border-slate-200/90 bg-white/92 text-slate-900"
    : "border-white/14 bg-[#0d1220]/90 text-white";

  const cardHeaderClass = isLightTheme ? "text-slate-500" : "text-slate-300/70";

  const imageWrapClass = isLightTheme
    ? "border-slate-200 bg-slate-100"
    : "border-white/12 bg-black";

  const infoTextClass = isLightTheme ? "text-slate-600" : "text-slate-300";

  const qrFrameClass = isLightTheme
    ? "border-slate-300 bg-white"
    : "border-white/14 bg-white/95";

  const leftMidX = useTransform(dragX, (value) => 124 + value * 0.35);
  const leftCurveX = useTransform(dragX, (value) => 125 + value * 0.45);
  const leftCurve2X = useTransform(dragX, (value) => 127 + value * 0.7);
  const leftEndX = useTransform(dragX, (value) => 130 + value);

  const rightMidX = useTransform(dragX, (value) => 136 + value * 0.35);
  const rightCurveX = useTransform(dragX, (value) => 135 + value * 0.45);
  const rightCurve2X = useTransform(dragX, (value) => 133 + value * 0.7);
  const rightEndX = useTransform(dragX, (value) => 130 + value);

  const leftMidY = useTransform(dragY, (value) => 145 + value * 0.65);
  const leftCurveY = useTransform(dragY, (value) => 153 + value * 0.8);
  const leftCurve2Y = useTransform(dragY, (value) => 160 + value * 0.95);
  const leftEndY = useTransform(dragY, (value) => 166 + value);

  const rightMidY = useTransform(dragY, (value) => 145 + value * 0.65);
  const rightCurveY = useTransform(dragY, (value) => 153 + value * 0.8);
  const rightCurve2Y = useTransform(dragY, (value) => 160 + value * 0.95);
  const rightEndY = useTransform(dragY, (value) => 166 + value);

  const leftStrapPath = useMotionTemplate`
    M 114 -260
    C 114 -60, 117 90, ${leftMidX} ${leftMidY}
    C ${leftCurveX} ${leftCurveY},
      ${leftCurve2X} ${leftCurve2Y},
      ${leftEndX} ${leftEndY}
  `;

  const rightStrapPath = useMotionTemplate`
    M 146 -260
    C 146 -60, 143 90, ${rightMidX} ${rightMidY}
    C ${rightCurveX} ${rightCurveY},
      ${rightCurve2X} ${rightCurve2Y},
      ${rightEndX} ${rightEndY}
  `;

  const leftHighlightPath = useMotionTemplate`
    M 114 -260
    C 114 -60, 117 90, ${leftMidX} ${leftMidY}
    C ${leftCurveX} ${leftCurveY},
      ${leftCurve2X} ${leftCurve2Y},
      ${leftEndX} ${leftEndY}
  `;

  const rightHighlightPath = useMotionTemplate`
    M 146 -260
    C 146 -60, 143 90, ${rightMidX} ${rightMidY}
    C ${rightCurveX} ${rightCurveY},
      ${rightCurve2X} ${rightCurve2Y},
      ${rightEndX} ${rightEndY}
  `;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normalizedY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    pointerX.set(Math.max(-1, Math.min(1, normalizedX)));
    pointerY.set(Math.max(-1, Math.min(1, normalizedY)));
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="relative mx-auto h-[590px] w-full max-w-[330px] touch-none sm:h-[595px]"
      data-cursor="card"
    >
      <div className="absolute left-1/2 top-0 w-[min(272px,76vw)] -translate-x-1/2">
        <motion.svg
          viewBox="0 0 260 600"
          className="pointer-events-none absolute left-1/2 top-0 z-20 h-[600px] w-full -translate-x-1/2 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="strap" x1="0" x2="1" y1="0" y2="0">
              <stop
                offset="0%"
                stopColor="rgb(var(--accent))"
                stopOpacity="0.72"
              />
              <stop offset="25%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop
                offset="50%"
                stopColor="rgb(var(--accent))"
                stopOpacity="0.95"
              />
              <stop offset="75%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop
                offset="100%"
                stopColor="rgb(var(--accent))"
                stopOpacity="0.72"
              />
            </linearGradient>

            <filter id="strapGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d={leftStrapPath}
            fill="none"
            stroke="url(#strap)"
            strokeLinecap="round"
            strokeWidth="10"
            filter="url(#strapGlow)"
          />

          <motion.path
            d={rightStrapPath}
            fill="none"
            stroke="url(#strap)"
            strokeLinecap="round"
            strokeWidth="10"
            filter="url(#strapGlow)"
          />

          <motion.path
            d={leftHighlightPath}
            fill="none"
            stroke="rgb(255 255 255 / 0.28)"
            strokeLinecap="round"
            strokeWidth="2"
          />

          <motion.path
            d={rightHighlightPath}
            fill="none"
            stroke="rgb(255 255 255 / 0.28)"
            strokeLinecap="round"
            strokeWidth="2"
          />

          <motion.g
            style={{
              x: dragX,
              y: dragY,
            }}
          >
            <rect
              x="120"
              y="158"
              width="20"
              height="28"
              rx="5"
              fill="#1e2433"
              stroke="rgb(255 255 255 / 0.65)"
              strokeWidth="1.5"
            />
            <rect
              x="125"
              y="163"
              width="10"
              height="11"
              rx="3"
              fill="rgb(var(--accent) / 0.55)"
            />
            <rect
              x="124"
              y="178"
              width="12"
              height="8"
              rx="3"
              fill="#788296"
              stroke="rgb(255 255 255 / 0.45)"
              strokeWidth="1"
            />
          </motion.g>
        </motion.svg>

        <motion.div
          className="absolute left-0 top-[150px] z-10 w-full cursor-grab select-none active:cursor-grabbing"
          style={{
            x: dragX,
            y: dragY,
            rotateZ: prefersReducedMotion ? 0 : swingRotate,
            rotateX: prefersReducedMotion ? 0 : tiltX,
            rotateY: prefersReducedMotion ? 0 : tiltY,
            transformPerspective: 1100,
            transformOrigin: "50% 0%",
          }}
          drag={!prefersReducedMotion}
          dragConstraints={{
            left: -350,
            right: 350,
            top: -80,
            bottom: 300,
          }}
          dragElastic={0.08}
          dragMomentum={false}
          dragPropagation={false}
          whileDrag={{
            scale: 1.03,
          }}
          onDragEnd={() => {
            animate(dragX, 0, {
              type: "spring",
              stiffness: 150,
              damping: 9,
              mass: 0.65,
            });
            animate(dragY, 0, {
              type: "spring",
              stiffness: 150,
              damping: 9,
              mass: 0.65,
            });
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <motion.article
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotateZ: [-0.75, 0.75, -0.75],
                    y: [0, -3.5, 0],
                  }
            }
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`relative overflow-hidden rounded-[24px] border p-3.5 backdrop-blur-2xl ${cardShellClass}`}
            style={{
              boxShadow: cardShadow,
              transformOrigin: "50% 0%",
            }}
          >
            <motion.div
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background: highlight,
              }}
            />

            <div className="relative z-10">
              {/* CARD HEADER */}
              <div
                className={`mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] ${cardHeaderClass}`}
              >
                <span>Studio Pass</span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  Active
                </span>
              </div>

              {/* PROFILE IMAGE */}
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-2xl border ${imageWrapClass}`}
              >
                <motion.img
                  src="/profile.jpg"
                  alt="Portrait of Reihan Rachma Shafira"
                  className={`h-full w-full object-cover transition duration-700 hover:scale-105 ${
                    isLightTheme
                      ? "grayscale-0 brightness-[1.02] contrast-[0.98]"
                      : "grayscale contrast-[1.06]"
                  }`}
                  style={{
                    x: imageX,
                    y: imageY,
                    scale: 1.06,
                  }}
                  draggable={false}
                />

                {/* Image gradient scrim */}
                <div
                  className={`absolute inset-0 ${
                    isLightTheme
                      ? "bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                      : "bg-gradient-to-t from-black/90 via-black/20 to-transparent"
                  }`}
                />

                {/* Profile information on photo */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <p
                      className="text-base font-bold leading-snug tracking-tight"
                      style={{
                        color: "#ffffff",
                        textShadow: "0 2px 10px rgba(0,0,0,0.75)",
                      }}
                    >
                      {profile.name}
                    </p>
                    <p
                      className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em]"
                      style={{
                        color: "rgba(241, 245, 249, 0.86)",
                        textShadow: "0 2px 8px rgba(0,0,0,0.65)",
                      }}
                    >
                      {profile.role}
                    </p>
                  </div>

                  <BadgeCheck className="h-6 w-6 shrink-0 text-accent drop-shadow-[0_0_16px_rgb(var(--accent)/0.85)]" />
                </div>
              </div>

              {/* CARD INFORMATION */}
              <div className="mt-3.5 grid grid-cols-[1fr_auto] items-center gap-3">
                <div className="space-y-1.5">
                  <p
                    className={`text-[11px] font-semibold tracking-[0.12em] ${infoTextClass}`}
                  >
                    PORTOFOLIO / 2026
                  </p>

                  <p className={`flex items-center gap-2 text-xs ${infoTextClass}`}>
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                    {profile.location}
                  </p>

                  <p className={`flex items-center gap-2 text-xs ${infoTextClass}`}>
                    <Radio className="h-3.5 w-3.5 shrink-0 text-accent" />
                    Open to selected work
                  </p>
                </div>

                <a
                  href={driveFolderLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`block h-16 w-16 overflow-hidden rounded-xl border p-1.5 transition hover:scale-[1.06] hover:border-accent/60 ${qrFrameClass}`}
                  aria-label="Open Google Drive folder"
                  title="Scan or click to open portfolio folder"
                >
                  <img
                    src={qrCodeUrl}
                    alt="QR code to open the Google Drive folder"
                    className="h-full w-full rounded-lg object-cover"
                    draggable={false}
                  />
                </a>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </div>
  );
}
