export const profile = {
  name: "Maurilio Saddoud",
  headline: "AI Engineer & Founder",
  blurb:
    "I build production ML systems and agentic workflows — shipped across enterprise scale and consumer products.",
  email: "maurilio@alignaisolutions.io",
  website: "https://maurilio.io",
  links: {
    github: "https://github.com/Maurilio-Saddoud",
    linkedin: "https://linkedin.com/in/",
  },
};

export const experience = [
  {
    company: "RoundTable SmartCasts",
    location: "Charlotte, NC",
    title: "Co-Founder & Engineer",
    dates: "Dec 2023 – Present",
    bullets: [
      "Launched an interactive AI podcast application serving 2,000+ users across 25 countries.",
      "Built and optimized a RAG pipeline (LangChain, FAISS, GPT-4) handling 100K+ API calls/day with <500ms p95 latency; reduced hallucinations from 23% to <3%.",
      "Built React Native + Node.js app on AWS with real-time streaming and accessible multimodal UX (text, voice, visual).",
    ],
    tags: ["RAG", "LangChain", "FAISS", "AWS", "React Native", "Node.js"],
  },
  {
    company: "Align AI Solutions",
    location: "Charlotte, NC",
    title: "Co-Founder & Engineer",
    dates: "Mar 2025 – Present",
    bullets: [
      "Increased e-commerce client revenue $400K/year by centralizing data across 7 platforms and automating inventory forecasting and purchase orders; eliminated stockouts across 3,200+ SKUs.",
      "Delivered 100K+ personalized recommendations via TONK, a multi-agent, multi-modal system scraping 200+ sources daily and reasoning over preferences and conversation context across SMS/phone/email.",
      "Shipped Promptly, an AI agent that drafts emails in the user’s voice, schedules meetings, and manages follow-ups from natural language commands.",
    ],
    tags: ["Agents", "Forecasting", "Data Pipelines", "LLMs"],
  },
  {
    company: "Lowe's Companies, Inc.",
    location: "Charlotte, NC",
    title: "Senior Software Engineer (Full Stack)",
    dates: "Jun 2021 – Sep 2025",
    bullets: [
      "Modernized 4 vendor-facing apps supporting $11.4B in vendor transactions; drove 220% conversion increase and 80% bug reduction.",
      "Built secure REST APIs with 95%+ test coverage managing sensitive data for 10K+ vendors.",
      "Improved Visual Search relevance 10% via PyTorch optimizations over a 500K+ product catalog.",
    ],
    tags: ["React", "Java", "REST", "AWS", "PyTorch"],
  },
];

export const highlights = [
  {
    title: "Agentic systems",
    body: "LLM tool use, guardrails, scheduling, and real memory — shipped as products.",
  },
  {
    title: "RAG at scale",
    body: "Vector search + evaluation loops to push latency down and hallucinations way down.",
  },
  {
    title: "Full-stack delivery",
    body: "React/React Native + backend APIs + infra — measured impact, not toy demos.",
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL"],
  ml: ["RAG", "Prompt Engineering", "LLM Fine-Tuning", "Embeddings", "PyTorch", "LangChain"],
  data: ["PostgreSQL", "MongoDB", "FAISS", "Data Pipelines"],
  cloud: ["AWS (EC2, Lambda, S3, Bedrock)", "GCP", "Docker", "Kubernetes", "CI/CD"],
  frontend: ["React", "React Native", "Next.js"],
  backend: ["Node.js", "Spring Boot", "REST APIs", "Microservices"],
};

export const education = {
  school: "Davidson College",
  degree: "B.S. Computer Science",
  minor: "Data Science",
  dates: "May 2023",
  gpa: "Major GPA: 3.8 | Overall GPA: 3.7",
};

export const speaking = {
  event: "WERC Global Talent Mobility Summit",
  where: "Sydney & Melbourne",
  date: "Sep 2025",
  body: "Keynote on AI agents; demoed a live agent that evaluated relocation decisions in 60 seconds vs. a 10-day manual process.",
};
