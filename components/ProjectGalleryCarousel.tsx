"use client";

import type { GalleryItem } from "@/content/types";
import { MediaBentoGrid } from "./MediaBentoGrid";

interface ProjectGalleryCarouselProps {
  gallery: GalleryItem[];
  projectTitle: string;
}

export function ProjectGalleryCarousel({
  gallery,
  projectTitle,
}: ProjectGalleryCarouselProps) {
  if (!gallery || gallery.length === 0) return null;

  return <MediaBentoGrid gallery={gallery} projectTitle={projectTitle} />;
}
