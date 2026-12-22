import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const SITE_URL = "https://vhaan.me";

/** Title, description and link preview for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      url: path,
      title,
      description,
      images: [
        {
          url: "/images/meta.png",
          width: 1200,
          height: 627,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    },
    twitter: { card: "summary_large_image", creator: "@vhaanca" },
  };
}

/** Tells search engines who the site is about. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}${profile.image}`,
  jobTitle: "Co-Founder & CTO",
  description: profile.bio,
  worksFor: {
    "@type": "Organization",
    name: "FIDARIS.AI",
    url: "https://fidaris.ai",
  },
  sameAs: profile.links,
};
