import type { Project } from "../types";

export const wardrobeAi: Project = {
  title: "wardrobe.ai",
  slug: "wardrobe-ai",
  headline: "Hackathon",
  description: "An AI-powered virtual try-on platform using computer vision to let users visualize clothing on their body in real-time, built for Hack the 6ix 2025.",
  url: "https://devpost.com/software/closetly-ai",
  tech: ["NextJS", "Tailwind CSS", "Vellum AI", "TypeScript", "Socket.IO Client", "Flask", "OpenCV"],
  overview: (
    <>
      <p><strong>Wardrobe.ai </strong>is an AI-powered virtual try-on platform designed to bridge the gap between digital shopping and the in-store dressing room experience. By leveraging advanced computer vision and generative AI, the application allows users to instantly visualize how clothing items will look on their actual body in real-time. Built for <strong>Hack the 6ix 2025</strong>, this project combines seamless video streaming with personalized style recommendations to create a smarter, more confident online shopping journey.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>The online fashion industry faces a massive challenge with returns, costing retailers an estimated <strong>$64 billion annually</strong>. Approximately <strong>30-50% of all online clothing purchases are returned</strong>, primarily because customers cannot accurately judge fit or style through static images. This "guesswork" leads to customer frustration, financial loss for brands, and significant environmental waste due to shipping and packaging.</p>
    </>
  ),
  solution: (
    <>
      <p>We developed a sophisticated web application that transforms a user's camera into a virtual mirror. The solution integrates:</p>
      <ul>
        <li><strong>Real-Time Body Detection:</strong> Utilizing <strong>MediaPipe</strong> and <strong>OpenCV</strong> to track user movements and poses instantly.</li>
        <li><strong>Generative AI Try-On:</strong> deploying the <strong>IDM-VTON</strong> model to realistically blend clothing items onto the user's live image, adjusting for fit and lighting.</li>
        <li><strong>Intelligent Styling:</strong> Incorporating <strong>Vellum AI</strong> to act as a personal stylist, analyzing user preferences to suggest outfits and combinations.</li>
      </ul>
    </>
  ),
  features: [
    {
      title: " Live Virtual Try-On",
      description: (
        <>
          <p>Point your camera to see clothing blended onto your body in real-time—no waiting for long processing times.</p>
        </>
      ),
    },
    {
      title: "Smart Wardrobe",
      description: (
        <>
          <p>Users can upload their own garment images or select from a curated digital collection to try on instantly.</p>
        </>
      ),
    },
    {
      title: "AI Personal Stylist",
      description: (
        <>
          <p>Get context-aware outfit recommendations based on occasion, style preferences, and current trends.</p>
        </>
      ),
    },
    {
      title: "Smart Pose Detection",
      description: (
        <>
          <p>The system automatically identifies optimal poses to capture the best possible frame for a realistic try-on.</p>
        </>
      ),
    },
    {
      title: "Cross-Platform Accessibility",
      description: (
        <>
          <p>A responsive React frontend ensures a seamless experience across mobile phones, tablets, and desktops without requiring an app download.</p>
        </>
      ),
    },
  ],
  results: [
    {
      title: "Reduced Return Rates",
      description: (
        <>
          <p>By providing an accurate preview of fit and style, the platform directly addresses the root cause of high return volumes.</p>
        </>
      ),
    },
    {
      title: "Sustainability Focus",
      description: (
        <>
          <p>Aligned with the <strong>Deloitte Green AI</strong> track, the project helps lower the carbon footprint associated with shipping returns and reduces textile waste.</p>
        </>
      ),
    },
    {
      title: "Technical Innovation",
      description: (
        <>
          <p>Successfully orchestrated a complex microservices architecture (Python/Flask backend, React frontend) to handle real-time video processing with low latency, proving that high-fidelity virtual try-ons can be fast and accessible.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "video", url: "https://www.youtube.com/watch?v=pn47szAi0uw" },
    { type: "image", url: "/images/projects/wardrobe-ai-1.webp" },
    { type: "image", url: "/images/projects/wardrobe-ai-2.webp" },
    { type: "image", url: "/images/projects/wardrobe-ai-3.webp" },
  ],
};
