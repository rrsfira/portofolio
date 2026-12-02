"use client";

import { FolderGallery } from "@/components/FolderGallery";

export function Projects() {
  return (
    <section id="projects" className="portfolio-page portfolio-page-embedded">
      <div className="portfolio-content">
        <FolderGallery embedded />
      </div>
    </section>
  );
}
