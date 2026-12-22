import type { Project } from "../types";

export const chessbrain: Project = {
  title: "ChessBrain",
  slug: "chessbrain",
  headline: "Client",
  description: "A full-stack chess training platform with interactive puzzles, grandmaster game analysis, and a freemium LMS for \"guess-the-move\" learning experiences.",
  url: "https://chessbrain.org",
  tech: ["NextJS", "Tailwind CSS", "React", "Supabase", "NextUI"],
  overview: (
    <>
      <p><strong>ChessBrain</strong> is a sophisticated, full-stack chess training platform built as a client project to bridge the gap between casual play and professional analysis. Developed using <strong>Next.js</strong> and <strong>TypeScript</strong>, the application serves as a comprehensive Learning Management System (LMS) for chess, featuring interactive puzzles, grandmaster game analysis, and a freemium subscription model. It is designed to offer tactile, "guess-the-move" learning experiences supported by a robust administrative backend for content management.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>The client required a scalable platform that could transform static chess data (PGNs) into an interactive learning experience while managing user subscriptions and content delivery.</p>
      <ul>
        <li><strong>Technical Complexity:</strong> Rendering deeply nested game variations and annotations requires complex state management that standard libraries cannot handle efficiently.</li>
        <li><strong>Content Management:</strong> The platform needed a bespoke CMS allowing administrators to upload games, curate puzzle collections, and manage user analytics without touching the codebase.</li>
        <li><strong>Monetization:</strong> A secure, seamless integration was needed to gate premium content and manage recurring billing cycles.</li>
      </ul>
    </>
  ),
  solution: (
    <>
      <p>I architected a high-performance web application centered around a custom-built interactive engine.</p>
      <ul>
        <li><strong>Frontend Engineering:</strong> Built with <strong>Next.js</strong> and <strong>TypeScript</strong>, leveraging <strong>Zustand</strong> for optimized local state management to handle complex board states and move trees without performance lag.</li>
        <li><strong>Interactive UI:</strong> Utilized <strong>Framer Motion</strong> for fluid animations and <strong>NextUI</strong> components to create a responsive, accessible interface that features flippable boards and dynamic move validation via <strong>Chess.js</strong>.</li>
        <li><strong>Backend Infrastructure:</strong> Implemented <strong>Supabase</strong> as a Backend-as-a-Service to handle multi-tenant authentication, real-time database interactions, and secure user data isolation.</li>
      </ul>
    </>
  ),
  features: [
    {
      title: "Advanced Game Analysis",
      description: (
        <>
          <p>A "guess-the-move" engine that records user annotations, presents engine-generated alternatives, and tracks move-by-move progress against Grandmaster play.</p>
        </>
      ),
    },
    {
      title: "Admin Command Center",
      description: (
        <>
          <p>A comprehensive dashboard granting administrators full oversight to upload PGNs, manage puzzle categories (Tactical vs. Positional), and analyze player engagement metrics.</p>
        </>
      ),
    },
    {
      title: "Subscription Ecosystem",
      description: (
        <>
          <p>Fully integrated <strong>Stripe</strong> payment processing to manage the Freemium business model, automatically gating access to advanced search tools and premium puzzle sets.</p>
        </>
      ),
    },
    {
      title: "Performance Analytics",
      description: (
        <>
          <p>A visual dashboard for users to track their development, featuring graph-based progress trackers for puzzle accuracy and difficulty progression.</p>
        </>
      ),
    },
    {
      title: "Customization Engine",
      description: (
        <>
          <p>A theming system managed via the admin dashboard, allowing for global control over board styles, piece sets, and interface themes.</p>
        </>
      ),
    },
  ],
  results: [
    {
      title: "Client Delivery",
      description: (
        <>
          <p>Successfully handed off a production-ready platform that met all business requirements, from content ingestion to revenue collection.</p>
        </>
      ),
    },
    {
      title: "Engineering Robustness",
      description: (
        <>
          <p>Solved the challenge of "recursive game tree" rendering using a combination of <strong>Zustand</strong> stores and recursive React components, ensuring 60fps performance even with complex game data.</p>
        </>
      ),
    },
    {
      title: "Scalable Architecture",
      description: (
        <>
          <p>The serverless architecture (Vercel + Supabase) ensures the platform can scale to handle increasing user loads without significant infrastructure overhead.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/chessbrain-1.webp" },
  ],
};
