import type { Project } from "../types";

export const studentos: Project = {
  title: "StudentOS",
  slug: "studentos",
  headline: "AI-Native Academic Workspace",
  description: "A complete academic OS that reimagines student productivity through intelligent automation and game theory. Built with Next.js 16, Supabase (PostgreSQL + pgvector), FastAPI, Drizzle ORM, React Query, and Tiptap.",
  url: "https://studentos.vhaan.me",
  tech: ["NextJS", "TypeScript", "React", "Tailwind CSS", "Supabase", "Upstash Redis", "QStash", "Vercel AI SDK", "OpenRouter", "Drizzle ORM", "TanStack Query", "Tiptap", "OpenAI", "fastAPI", "RAG"],
  overview: (
    <>
      <p>StudentOS is a complete academic OS that reimagines student productivity through intelligent automation and game theory. I architected a hybrid RAG system that combines a Python FastAPI microservice for PDF processing with client-side vector search, enabling AI to parse syllabi, extract assignments, and create tasks via natural language.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>University students face a fragmented academic experience. Courses are tracked in one app, assignments in another, calendars elsewhere, and grade calculations on scattered spreadsheets. This leads to:</p>
      <ul>
        <li>Missed deadlines — Important assignments slip through the cracks when information lives in multiple places. </li>
        <li>Grade uncertainty — Students don't know where they stand or what they need to score on remaining work to achieve their goals. </li>
        <li>Manual data entry — Copying syllabus information into task managers is tedious and error-prone. </li>
        <li>Schedule chaos — University calendar exports are confusing, with recurring events, exceptions, and cryptic location codes. </li>
        <li>No proactive alerts — Students only realize deadlines are approaching when it's already too late.</li>
      </ul>
      <p><strong>The core problem: there was no unified, intelligent system designed specifically for the academic workflow.</strong></p>
    </>
  ),
  solution: (
    <>
      <h2><strong>Key Innovations:</strong></h2>
      <ul>
        <li><strong>Hybrid RAG Architecture - </strong>Dual ingestion pipeline: FastAPI microservice processes PDFs with semantic chunking and OpenAI embeddings, while Next.js handles real-time vector search using Supabase pgvector (1536-dim vectors with cosine similarity)</li>
        <li><strong>Study Debt Gamification - </strong>Transformed overdue tasks into a "debt system" where academic procrastination becomes tangible. Your "credit score" drops as tasks pile up, creating urgency through psychological nudging rather than notifications alone</li>
        <li><strong>Linear-Inspired Keyboard-Driven Interface - </strong>Built entire app for keyboard-first interaction (cmd+k, cmd+/, cmd+.) with optimistic UI updates that make every interaction feel instant. Solved complex state management where optimistic updates, offline caching, and real-time sync coexist</li>
        <li><strong>Multi-Modal Data Ingestion - </strong>Fuzzy course matching for ICS schedule import (Levenshtein distance algorithm), AI-powered syllabus parsing that extracts assignments, exams, and grade weights automatically, and rich text notes with Tiptap editor</li>
        <li><strong>Intelligent Deadline System - </strong>Cron-based notification engine with 24h/6h/1h windows, deduplication tracking to prevent spam, and contextual push notifications that surface tasks directly in OS</li>
      </ul>
      <p>The result is a production-grade academic assistant that doesn't just organize your coursework—it actively keeps you on track through intelligent anticipation, psychological design, and AI-powered automation.</p>
    </>
  ),
  features: [
    {
      title: "Hybrid RAG Architecture",
      description: (
        <>
          <p>Dual ingestion pipeline: FastAPI microservice processes PDFs with semantic chunking and OpenAI embeddings, while Next.js handles real-time vector search using Supabase pgvector (1536-dim vectors with cosine similarity)</p>
        </>
      ),
    },
    {
      title: "Study Debt Gamification",
      description: (
        <>
          <p>Transformed overdue tasks into a "debt system" where academic procrastination becomes tangible. Your "credit score" drops as tasks pile up, creating urgency through psychological nudging rather than notifications alone</p>
        </>
      ),
    },
    {
      title: "Linear-Inspired Keyboard-Driven Interface",
      description: (
        <>
          <p>Built entire app for keyboard-first interaction (cmd+k, cmd+/, cmd+.) with optimistic UI updates that make every interaction feel instant. Solved complex state management where optimistic updates, offline caching, and real-time sync coexist</p>
        </>
      ),
    },
    {
      title: "Multi-Modal Data Ingestion",
      description: (
        <>
          <p>Fuzzy course matching for ICS schedule import (Levenshtein distance algorithm), AI-powered syllabus parsing that extracts assignments, exams, and grade weights automatically, and rich text notes with Tiptap editor</p>
        </>
      ),
    },
    {
      title: "Adaptive Task Management",
      description: (
        <>
          <p>Three synchronized views (list, kanban, calendar) with drag-and-drop rescheduling, grade analytics per course, and weighted grade tracking that calculates what you need on finals</p>
        </>
      ),
    },
  ],
  results: [
    {
      title: "Complex State Synchronization",
      description: (
        <>
          <p>Implemented optimistic updates that cache locally, sync to Supabase, and rollback on failure—making the app feel instant even on slow networks</p>
        </>
      ),
    },
    {
      title: "Semantic Search at Scale",
      description: (
        <>
          <p>pgvector integration with ivfflat indexes for sub-second retrieval across thousands of document chunks, with RAG tool calling in AI chat for course context</p>
        </>
      ),
    },
    {
      title: "Real-Time Deadline Automation",
      description: (
        <>
          <p>Background jobs check every 2 hours, track sent notifications per task, and clean up historical data—ensuring the system scales without bloat</p>
        </>
      ),
    },
    {
      title: "Production-Grade Academic Assistant",
      description: (
        <>
          <p>The result is a production-grade academic assistant that doesn't just organize your coursework—it actively keeps you on track through intelligent anticipation, psychological design, and AI-powered automation</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/studentos-1.webp" },
    { type: "image", url: "/images/projects/studentos-2.webp" },
    { type: "image", url: "/images/projects/studentos-3.webp" },
  ],
};
