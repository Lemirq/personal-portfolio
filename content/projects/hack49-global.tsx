import type { Project } from "../types";

export const hack49Global: Project = {
  title: "Hack49 Global",
  slug: "hack49-global",
  headline: "Hackathon",
  description: "A full-stack hackathon management platform I built as Co-Founder of Hack49 Global, handling registration, team formation, and judging for hundreds of international participants.",
  url: "https://hack49.com",
  tech: ["NextJS", "Tailwind CSS", "Framer Motion", "Supabase", "NextUI"],
  overview: (
    <>
      <p>As the <strong>Co-Founder and Lead Engineer</strong> of <strong>Hack49 Global</strong>, I architected and built the entire digital infrastructure that powered this global hackathon. Rather than relying on rigid third-party tools, I developed a bespoke, full-stack management platform designed to handle the complete event lifecycle—from initial participant registration to final project judging. The system served as the central hub for hundreds of participants and administrators, ensuring a seamless experience for our international community.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>Organizing a global-scale hackathon presents unique logistical challenges: managing high volumes of applications, tracking referral growth, and coordinating judging across different time zones.</p>
      <ul>
        <li><strong>Fragmentation:</strong> Using disparate tools (Typeform for apps, spreadsheets for data, Slack for comms) leads to data silos and administrative burnout.</li>
        <li><strong>Lack of Engagement:</strong> Standard forms fail to excite participants or incentivize growth through gamification.</li>
        <li><strong>Operational Bottlenecks:</strong> Manual application review processes are slow and prone to human error.</li>
      </ul>
    </>
  ),
  solution: (
    <>
      <p>I built a unified, high-performance web application using <strong>Next.js</strong> and <strong>Supabase</strong>. The platform was designed with two distinct, secure interfaces:</p>
      <p><strong>Hacker Portal:</strong> A gamified dashboard for applicants to manage their status and access resources.</p>
      <p><strong>Admin Command Center:</strong> A data-heavy dashboard for organizers to visualize metrics and process data.</p>
      <p>By leveraging <strong>Supabase</strong> for real-time database interactions and authentication, the system provided instant feedback and updates without the overhead of managing complex server infrastructure.</p>
    </>
  ),
  features: [
    {
      title: "Comprehensive Admin Dashboard",
      description: (
        <>
          <p>A mission-control center featuring real-time data visualization (charts/graphs) for signups, acceptance rates, and demographic breakdowns. It includes powerful filtering tools to review and grade applications efficiently.</p>
        </>
      ),
    },
    {
      title: "Gamified User Portal",
      description: (
        <>
          <p>Features a robust <strong>Referral System</strong> with leaderboards and prize tracking to incentivize organic growth, alongside dynamic countdown timers and perk redemption sections.</p>
        </>
      ),
    },
    {
      title: "Integrated Judging System",
      description: (
        <>
          <p>A digital rubric module allowing judges to score projects on <em>Technical Implementation</em>, <em>Design</em>, and <em>Presentation</em> directly within the app, automating the tabulation of winners.</p>
        </>
      ),
    },
    {
      title: "Automated Workflows",
      description: (
        <>
          <p>The system handles intelligent email notifications (powered by the backend) to guide users through incomplete applications or notify them of acceptance/rejection.</p>
        </>
      ),
    },
    {
      title: "Role-Based Access Control",
      description: (
        <>
          <p>Strict security policies ensure that sensitive applicant data is only accessible to authorized administrators, while users see only their own personalized views.</p>
          <h2 />
        </>
      ),
    },
  ],
  results: [
    {
      title: "Operational Efficiency",
      description: (
        <>
          <p>The platform automated approximately <strong>80% of the administrative overhead</strong>, allowing the founding team to focus on logistics and partnerships rather than data entry.</p>
        </>
      ),
    },
    {
      title: "Growth Driver",
      description: (
        <>
          <p>The custom-built referral system was a key factor in our marketing strategy, directly contributing to the event's global reach by incentivizing peer-to-peer sharing.</p>
        </>
      ),
    },
    {
      title: "Flawless Execution",
      description: (
        <>
          <p>The system successfully handled the event's traffic with zero downtime, proving the reliability of the architecture under real-world stress.</p>
        </>
      ),
    },
    {
      title: "Leadership",
      description: (
        <>
          <p>Beyond just writing code, this project demonstrated my ability to translate business requirements (as a co-founder) into a tangible, mission-critical technical product.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/hack49-global-1.webp" },
  ],
};
