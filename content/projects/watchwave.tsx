import type { Project } from "../types";

export const watchwave: Project = {
  title: "WatchWave",
  slug: "watchwave",
  headline: "Application",
  description: "A modern open-source streaming platform for movies and TV shows, combining free content aggregation with a Netflix-like polished user experience.",
  url: "https://watchwave-v2.vercel.app",
  tech: ["NextJS", "React", "Tailwind CSS", "TMDB", "Framer Motion"],
  overview: (
    <>
      <p><strong>WatchWave</strong> is a modern, open-source streaming platform designed to provide a premium viewing experience for movies and TV shows. Built as a high-performance web application hosted on <strong>Vercel</strong>, it bridges the gap between free content availability and the polished, user-centric design found in subscription services like Netflix. The platform operates on a decentralized content model, aggregating streams from external sources without hosting files directly, ensuring a lightweight and scalable architecture.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>While free streaming sites like Soap2Day and HiMovies offer vast libraries of content, they often suffer from <strong>clunky, unintuitive user interfaces</strong> and poor navigation. Users seeking free entertainment are frequently forced to compromise on experience, dealing with unresponsive layouts and disorganized catalogs that make discovery and playback difficult.</p>
    </>
  ),
  solution: (
    <>
      <p>I approached this project as a <strong>self-driven deep dive into modern web development</strong>, teaching myself <strong>Next.js</strong> from scratch to bring this vision to life.</p>
      <ul>
        <li><strong>Modern Frontend Architecture:</strong> Leveraging <strong>Next.js</strong>, <strong>TailwindCSS</strong>, and <strong>Framer</strong>, I engineered a responsive, cinema-style interface that mimics the fluidity of top-tier streaming services.</li>
        <li><strong>Backend {"&"} Infrastructure:</strong> I utilized <strong>Supabase</strong> as a robust backend-as-a-service to handle authentication and database needs, replacing complex server management with scalable cloud infrastructure.</li>
        <li><strong>Dynamic Aggregation:</strong> The system uses custom scrapers to fetch video links in real-time from third-party providers (e.g., Primewire, ZoeChip), ensuring high availability.</li>
        <li><strong>Deployment:</strong> The entire platform is serverless and hosted on <strong>Vercel</strong>, ensuring global edge caching and lightning-fast load times.</li>
      </ul>
    </>
  ),
  features: [
    {
      title: "Netflix-Style UI",
      description: (
        <>
          <p>A sleek, dark-mode interface with smooth animations and responsive design that works seamlessly across desktop and mobile.</p>
        </>
      ),
    },
    {
      title: "Continue Watching",
      description: (
        <>
          <p>Automatically tracks playback progress via Supabase, allowing users to resume movies and episodes exactly where they left off.</p>
        </>
      ),
    },
    {
      title: "Personal Watchlists",
      description: (
        <>
          <p>A cloud-synced library system that lets users curate their own list of titles to watch later.</p>
        </>
      ),
    },
    {
      title: "Multi-Source Aggregation",
      description: (
        <>
          <p>If a stream fails, the intelligent player automatically routes to alternative providers/mirrors to maintain uninterrupted playback.</p>
        </>
      ),
    },
    {
      title: "Rich Metadata",
      description: (
        <>
          <p>Deep integration with <strong>TMDB (The Movie Database)</strong> API to provide high-quality posters, synopses, and cast details.</p>
          <h2 />
        </>
      ),
    },
  ],
  results: [
    {
      title: "Massive Adoption",
      description: (
        <>
          <p>The platform grew organically to serve over <strong>100,000+ users worldwide</strong> with zero marketing spend.</p>
        </>
      ),
    },
    {
      title: "High Engagement",
      description: (
        <>
          <p>Achieved a total of <strong>1.4 Million+ views</strong> during its active lifespan.</p>
        </>
      ),
    },
    {
      title: "Personal Growth",
      description: (
        <>
          <p>This project served as my primary vehicle for mastering <strong>Next.js</strong> and full-stack development, taking me from a beginner to building a production-grade application that served thousands of concurrent users.</p>
        </>
      ),
    },
    {
      title: "Scalability",
      description: (
        <>
          <p>Successfully handled high traffic volumes on a student budget by utilizing Vercel's edge network and an outsourced content model.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/watchwave-1.webp" },
  ],
};
