"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { portfolioFolders } from "@/lib/portfolio-data";

function getPreviewUrl(path: string) {
  if (path.toLowerCase().endsWith(".pdf")) {
    return path.replace(/\.pdf$/i, "-cover.jpg");
  }
  return path;
}

function Folder({
  folder,
  index,
}: {
  folder: (typeof portfolioFolders)[number];
  index: number;
}) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const href = `/portfolio/${folder.slug}`;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [8, -8]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });

  useEffect(() => {
    router.prefetch(href);
  }, [href, router]);

  const openFolder = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => router.push(href), 220);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.button
      type="button"
      className={`folder-card folder-card-${index + 1} ${opening ? "is-opening" : ""}`}
      onClick={openFolder}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={{ opacity: 0, y: 64, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.11, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -14, scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      onPointerEnter={() => router.prefetch(href)}
      onFocus={() => router.prefetch(href)}
      style={
        {
          "--folder-accent": folder.accent,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformPerspective: 1000,
        } as React.CSSProperties
      }
      aria-label={`Open ${folder.label} gallery`}
    >
      <span className="folder-tab" />
      <span className="folder-back" />
      <span className="folder-documents">
        {folder.documents.map((document, documentIndex) => (
          <span
            className="folder-document"
            key={document}
            style={
              {
                "--document-index": documentIndex,
                backgroundImage: `url("${getPreviewUrl(document)}")`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
      <span className="folder-front">
        <span className="folder-shine" />
        <span className="folder-meta">
          <strong>{folder.count}</strong>
          <small>{folder.label}</small>
        </span>
        <span className="folder-action">
          <FolderOpen size={19} />
          <ArrowUpRight size={14} />
        </span>
      </span>
      <span className="folder-index">0{index + 1}</span>
    </motion.button>
  );
}

export function FolderGallery({ embedded = false }: { embedded?: boolean }) {
  return (
    <section className="folder-stage" aria-label="Portfolio folders">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="folder-intro"
      >
        <span className="gallery-eyebrow">
          <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
          Selected work / 2026
          <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
        </span>
        {embedded ? (
          <h2>
            Ideas, shaped
            <br />
            <em>into something real.</em>
          </h2>
        ) : (
          <h1>
            Ideas, shaped
            <br />
            <em>into something real.</em>
          </h1>
        )}
        <p>
          Explore a curated archive of interfaces, certificates, and milestones.
        </p>
      </motion.div>
      <div className="folders-row">
        {portfolioFolders.map((folder, index) => (
          <Folder key={folder.slug} folder={folder} index={index} />
        ))}
      </div>
      <div className="stage-footnote">
        <span>Hover to preview</span>
        <span className="stage-line" />
        <span>Click a folder to open</span>
      </div>
    </section>
  );
}
