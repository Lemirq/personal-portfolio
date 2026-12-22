import type { Project } from "../types";

export const envpass: Project = {
  title: "envpass",
  slug: "envpass",
  headline: "Encrypted secret sharing for hackathon teams.",
  description: "A web app for securely sharing API keys and environment variables with your team. Create a room, share a 6-character code, and sync secrets in real-time — encrypted via WorkOS Vault, zero plaintext at rest.",
  url: "https://envpass.vhaan.me",
  tech: ["NextJS", "Tailwind CSS", "TypeScript", "Convex", "WorkOS"],
  overview: (
    <>
      <p>Every hackathon team hits the same moment — someone sets up the Stripe sandbox and the OpenAI key and now needs to get those credentials to three other teammates. What follows is API keys dumped raw in Discord DMs, <code>.env</code> screenshots in group chats, and secrets sitting in plaintext in places they shouldn't be.</p>
      <p>envpass replaces that entire workflow with a secure, real-time vault. Create a room, get a 6-character invite code, and your team has an encrypted space to share secrets — synced instantly via Convex, encrypted at rest via WorkOS Vault, and shredded when the hackathon's over.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>Sharing API keys and environment variables during hackathons is a security nightmare. Teams routinely paste secrets in plaintext across Discord DMs, Slack channels, emails, and shared docs. These credentials persist indefinitely in chat histories and can be compromised if any of those channels are breached.</p>
      <p>Existing solutions like Doppler, 1Password, and HashiCorp Vault are built for enterprise teams with onboarding friction that doesn't fit the pace of a 36-hour hackathon. There's no tool designed specifically for fast, ephemeral, secure secret sharing at hackathon speed.</p>
    </>
  ),
  solution: (
    <>
      <p>envpass is a web app purpose-built for the hackathon use case. A room owner creates a vault, gets a short invite code they can share verbally or via text, and teammates join to access encrypted secrets in real-time.</p>
      <p>Every secret value is encrypted via WorkOS Vault using HSM-backed envelope encryption with a unique data encryption key per secret. The Convex database only stores opaque Vault object references — never plaintext. Values are masked by default in the UI and decrypted on-demand only when a user copies to clipboard, which auto-clears after 30 seconds. A full audit trail logs every read, write, copy, and export with the user and timestamp.</p>
    </>
  ),
  features: [
    {
      title: "HSM-Backed Encryption",
      description: (
        <>
          <p>Every secret is encrypted with a unique key via WorkOS Vault's envelope encryption. The database stores only opaque references — plaintext values never touch our infrastructure.</p>
        </>
      ),
    },
    {
      title: "Real-Time Sync",
      description: (
        <>
          <p>Powered by Convex's reactive subscriptions. When a teammate adds a secret, it appears in everyone's room instantly — no polling, no refreshing.</p>
        </>
      ),
    },
    {
      title: "Bulk .env Import & Export",
      description: (
        <>
          <p>Paste an entire <code>.env</code> file and envpass parses and encrypts each key-value pair individually. Export everything back out as a downloadable <code>.env</code> file with one click.</p>
        </>
      ),
    },
    {
      title: "Copy-Only Access",
      description: (
        <>
          <p>Secret values are masked by default. Users copy to clipboard on-demand — the decrypted value is never rendered in the DOM. Clipboard auto-clears after 30 seconds to prevent lingering exposure.</p>
        </>
      ),
    },
    {
      title: "Full Audit Trail",
      description: (
        <>
          <p>Every secret read, write, copy, export, and member change is logged with the user and timestamp. Room owners have complete visibility into who accessed what and when.</p>
        </>
      ),
    },
    {
      title: "Room Shredding",
      description: (
        <>
          <p>When the hackathon's over, the room owner shreds the room — deleting all secrets and membership data. No lingering credentials.</p>
        </>
      ),
    },
  ],
  results: [
    {
      title: "Built in One Day",
      description: (
        <>
          <p>Went from idea to deployed product in a single day, demonstrating that secure infrastructure doesn't require weeks of setup when leveraging the right tools (WorkOS Vault + Convex + Next.js).</p>
        </>
      ),
    },
    {
      title: "Zero Plaintext Architecture",
      description: (
        <>
          <p>Successfully implemented a system where the application database never stores a single plaintext secret value — only opaque encrypted references that are useless without access to WorkOS Vault's HSM-backed keys.</p>
        </>
      ),
    },
    {
      title: "Open Source",
      description: (
        <>
          <p>Fully open-sourced on GitHub, allowing anyone to audit the security model, verify the encryption claims, and self-host if desired. Transparency as a trust mechanism.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/envpass-1.webp" },
    { type: "video", url: "https://www.youtube.com/watch?v=JUOX7snXspQ" },
    { type: "image", url: "/images/projects/envpass-2.webp" },
    { type: "image", url: "/images/projects/envpass-3.webp" },
  ],
};
