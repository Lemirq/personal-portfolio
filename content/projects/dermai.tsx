import type { Project } from "../types";

export const dermai: Project = {
  title: "DermAI",
  slug: "dermai",
  hidden: true,
  headline: "Application",
  description: "An AI-driven dermatology assistant using deep learning to analyze skin conditions and provide instant diagnostic guidance with an interactive chatbot.",
  url: "https://github.com/RishiShah99/DermAI",
  tech: ["NextJS", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "Flask", "Pytorch", "OpenAI"],
  overview: (
    <>
      <p><strong>DermAI</strong> is an AI-driven dermatology assistant designed to provide near-instant analysis and guidance for skin conditions. Developed as a team initiative, the platform leverages deep learning and generative AI to act as a first-line diagnostic tool, bridging the gap between patient uncertainty and professional medical advice. It combines a highly accurate image classification model with an interactive chatbot to assess urgency and offer actionable next steps.</p>
    </>
  ),
  problemStatement: (
    <>
      <p>Access to dermatological care is often limited by long wait times, high costs, and a shortage of specialists, particularly in underserved areas. This accessibility gap leads to high rates of misdiagnosis for common conditions and delayed treatment for critical issues. Patients often resort to unverified online searches, resulting in unnecessary anxiety or dangerous negligence of serious symptoms.</p>
    </>
  ),
  solution: (
    <>
      <p>Our team engineered a sophisticated hybrid system that pairs a dedicated computer vision backend with a modern, interactive frontend:</p>
      <ul>
        <li><strong>Deep Learning Engine:</strong> We built a custom Python Flask backend to serve a <strong>DenseNet121</strong> model implemented in PyTorch. The model was fine-tuned on the <strong>DermNet dataset</strong> (19,500 images across 23 categories) to ensure robust classification capabilities.</li>
        <li><strong>Generative Guidance:</strong> We integrated the <strong>Vercel AI SDK</strong> with <strong>Google's Gemini</strong> models to create a context-aware chatbot that interprets the diagnosis and answers patient questions in plain language.</li>
        <li><strong>RAG Architecture:</strong> To ensure medical relevance, we implemented Retrieval-Augmented Generation (RAG) using <strong>OpenAI embeddings</strong>, allowing the system to ground its advice in verified dermatological literature and reduce hallucinations.</li>
      </ul>
    </>
  ),
  features: [
    {
      title: "High-Speed Classification",
      description: (
        <>
          <p>Delivers skin condition predictions in <strong>4–5 seconds</strong>, identifying specific conditions from a database of 23 distinct categories.</p>
        </>
      ),
    },
    {
      title: "Urgency Detection Logic",
      description: (
        <>
          <p>Automatically categorizes cases as <em>Urgent</em>, <em>Moderate</em>, or <em>Non-Critical</em>, helping prioritize patients who need immediate medical attention.</p>
        </>
      ),
    },
    {
      title: "Interactive AI Consultant",
      description: (
        <>
          <p>A chat interface that explains the diagnosis, suggests home care remedies, and advises on when to see a doctor.</p>
        </>
      ),
    },
    {
      title: "Secure Cloud Infrastructure",
      description: (
        <>
          <p>Utilizes <strong>Supabase</strong> for encrypted storage of patient images and medical metadata, ensuring data privacy and fast retrieval.</p>
        </>
      ),
    },
    {
      title: "Evidence-Based Answers",
      description: (
        <>
          <p>The RAG system dynamically retrieves relevant medical excerpts to support every AI response with factual data.</p>
          <h2 />
        </>
      ),
    },
  ],
  results: [
    {
      title: "Clinical-Grade Accuracy",
      description: (
        <>
          <p>The model achieved a <strong>Top-1 accuracy of 66%</strong> and a <strong>Top-5 accuracy of 93%</strong>, matching or outperforming general practitioners in image-based diagnostic tasks.</p>
        </>
      ),
    },
    {
      title: "Healthcare Efficiency",
      description: (
        <>
          <p>Designed to lower healthcare costs by filtering benign cases and reducing unnecessary specialist visits.</p>
        </>
      ),
    },
    {
      title: "Scalable Impact",
      description: (
        <>
          <p>The architecture supports future expansion into telemedicine, with plans for multi-language support and wearable device integration to further democratize access to skin health monitoring.</p>
        </>
      ),
    },
  ],
  gallery: [
    { type: "image", url: "/images/projects/dermai-1.webp" },
  ],
};
