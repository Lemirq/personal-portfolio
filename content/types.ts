import type { ReactNode } from "react";

export type GalleryItem =
  | { type: "image"; url: string }
  | { type: "video"; url: string; caption?: string };

export type ProjectEntry = {
  title: string;
  description?: ReactNode;
};

export type Project = {
  title: string;
  /** Gives the project its own page at /projects/<slug>. */
  slug?: string;
  /** Unlisted: left out of the project lists, but its page still works. */
  hidden?: boolean;
  headline?: string;
  description?: string;
  url?: string;
  tech?: string[];
  overview?: ReactNode;
  problemStatement?: ReactNode;
  solution?: ReactNode;
  features?: ProjectEntry[];
  results?: ProjectEntry[];
  gallery?: GalleryItem[];
};
