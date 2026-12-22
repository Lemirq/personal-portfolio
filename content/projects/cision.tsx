import type { Project } from "../types";

export const cision: Project = {
  title: "Cision",
  slug: "cision",
  headline: "Interactive 3D map that instantly redesigns dangerous intersections for safer cities",
  description: "Cision transforms abstract traffic data into visual, AI-powered intersection redesigns. Click on high-risk locations to see instant safety improvements including protected bike lanes, clearer signage, and optimized pedestrian crossings with multi-stakeholder insights.",
  url: "https://github.com/Lemirq/cision",
  tech: ["NextJS", "React", "Tailwind CSS", "shadcn", "MapboxGL", "Vercel AI SDK", "Eleven Labs", "Nano Banana Pro", "Gemini API", "Toronto Police Open Data", "Google Maps API", "MongoDB", "Sharp", "Pandas"],
  overview: (
    <>
      <p>Cision is an interactive 3D map that instantly redesigns dangerous intersections to be safer. Users can click on high-risk locations and see AI-generated improvements in real time, including:</p>
      <ul>
        <li>Clearer signage and lane markings</li>
        <li>Protected bike lanes and optimized pedestrian crossings</li>
        <li>Multi-stakeholder insights (cyclist, civil engineer, policymaker perspectives)</li>
        <li>Actionable safety audits with concrete recommendations</li>
      </ul>
      <p>By turning abstract traffic data into a visual, human-centered experience, Cision helps cities prioritize and implement safety measures faster and more effectively.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>City planning is slow, abstract, and often disconnected from the people who use the streets every day. Dangerous intersections in Toronto and cities worldwide continue to put cyclists and pedestrians at risk, yet decision-makers lack tools to visualize the impact of safety improvements instantly.</p>
      <p>Cision was inspired by a personal experience: my cousin Aarav bikes to school near Queen and Spadina. One day, a car rolled through a right turn and missed him by just a meter while he was in the crosswalk. Later, I discovered that intersection was already flagged as high-risk in city data. That moment made the problem personal and clear: <strong>data alone is not enough. Cities need a way to see danger and act before accidents happen.</strong></p>
    </>
  ),
  solution: (
    <>
      <p>Cision is powered by a modern tech stack combining AI image generation, geospatial analysis, and interactive front-end design:</p>
      <p><strong>Frontend Framework {"&"} UI:</strong> Next.js 16, TypeScript, Tailwind CSS 4</p>
      <p><strong>Mapping {"&"} Visualization:</strong> Mapbox GL, React Map GL</p>
      <p><strong>AI {"&"} Machine Learning:</strong> Google Gemini 2.5 Flash, Google Gemini Nano Banana (intersection redesign image generation), ElevenLabs (real-time voice synthesis), Vercel AI SDK</p>
      <p><strong>Backend {"&"} Data:</strong> Next.js API Routes (serverless), MongoDB (collision data storage), Sharp (image processing)</p>
    </>
  ),
  features: [
    {
      title: "AI-Powered Intersection Redesigns",
      description: (
        <>
          <p>Click on dangerous intersections to instantly see AI-generated safety improvements with realistic visualizations</p>
        </>
      ),
    },
    {
      title: "Multi-Stakeholder Perspectives",
      description: (
        <>
          <p>View insights from cyclists, civil engineers, and policymakers to understand safety issues from all angles</p>
        </>
      ),
    },
    {
      title: "Interactive 3D Mapping",
      description: (
        <>
          <p>Explore high-risk locations on an intuitive 3D map powered by Mapbox GL with real collision data</p>
        </>
      ),
    },
    {
      title: "Actionable Safety Audits",
      description: (
        <>
          <p>Get concrete recommendations and implementation steps for real-world safety improvements</p>
        </>
      ),
    },
  ],
  results: [
    {
      title: "Visual-First Urban Safety Tool",
      description: (
        <>
          <p>Successfully transformed raw collision data into actionable visual insights that decision-makers can understand at a glance</p>
        </>
      ),
    },
    {
      title: "Multi-Perspective Framework",
      description: (
        <>
          <p>Built a framework enabling planners to see problems from the eyes of cyclists, engineers, and policymakers</p>
        </>
      ),
    },
    {
      title: "Real-World Impact Potential",
      description: (
        <>
          <p>Developed actionable safety audits with concrete steps for implementation in cities worldwide</p>
        </>
      ),
    },
    {
      title: "Best Use of MongoDB - DeltaHacks 2026",
      description: (
        <>
          <p>Won Best Use of MongoDB at DeltaHacks 2026 for innovative implementation of collision data storage and cluster persistence</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "video", url: "https://youtu.be/Lu3QH05z3w4" },
    { type: "image", url: "/images/projects/cision-1.webp" },
    { type: "image", url: "/images/projects/cision-2.webp" },
    { type: "image", url: "/images/projects/cision-3.webp" },
  ],
};
