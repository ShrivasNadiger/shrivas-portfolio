// ─────────────────────────────────────────────────────────────
//  Edit this file to update your portfolio. Everything on the
//  page is built from the data below. Replace [placeholders].
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Shrivas Nadiger",
  title: "AI Software Developer",
  tagline:
    "I build fast, clean, reliable AI-integrated websites and software with AI-assisted coding. Definitely not a vibe coder.",
  email: "shrivasnadiger@gmail.com",
  resume: "/Shrivas_Shripad_Nadiger_Resume.pdf", // file lives in /public
  socials: [
    { label: "GitHub", url: "https://github.com/ShrivasNadiger" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/shrivas-shripad-nadiger-0a2438264/",
    },
    { label: "LeetCode", url: "https://leetcode.com/u/BcnibtvrFx/" },
  ],
};

export const about: string[] = [
  "I am Shrivas Shripad Nadiger, a Software Developer and AI enthusiast with a BE in Artificial Intelligence and Data Science from CMR Institute of Technology, Bengaluru. I'm passionate about building intelligent and innovative software solutions.",
  "My expertise spans Full-Stack Development, Generative AI, and Enterprise Application Integration. I enjoy working with LLMs, RAG pipelines, AI agents, MCP, and exploring real-time speech-to-speech AI architectures.",
  "Driven by curiosity and continuous learning, I enjoy exploring emerging technologies and solving real-world challenges. My goal is to transform innovative ideas into efficient, scalable, and impactful solutions.",
  "I am currently looking for a full-time opportunity as an AI and Full-Stack Developer.",
];

export type Experience = {
  date: string;
  role: string;
  company: string;
  url?: string;
  desc: string;
  tags: string[];
};

export const experience: Experience[] = [
  {
    date: "Feb 2026 — April 2026",
    role: "Gen AI Intern",
    company: "CampusPe",
    url: "#",
    desc: "Worked on LLM API integration using Groq, including prompt tuning, and retry/error handling. Built a RAG application using LangChain, with ChromaDB set up for vector storage and similarity-based (cosine similarity) retrieval.",
    tags: ["Python", "LangChain", "ChromaDB", "LLMs"],
  },
  {
    date: "April 2026 — July 2026",
    role: "Programmer Analyst Trainee",
    company: "Cognizant",
    url: "#",
    desc: "Gained practical knowledge of application and system integration using REST and SOAP Web Services, along with proficiency in ESQL for message transformation, data processing, and integration flow development. Developed a foundational understanding of Message Queues (MQ) and asynchronous communication between enterprise applications.",
    tags: ["IBM ACE", "REST", "SOAP", "Web services", "ESQL"],
  },
];

export type Project = {
  title: string;
  label: string; // e.g. "Full-stack", "Open source"
  desc: string;
  tags: string[];
  github: string;
  demo?: string; // live site
  video?: string; // YouTube/Loom link → shows a "Demo video" button
  //               or a small local file '/videos/name.mp4' → plays on the page
  image?: string; // screenshot in /public/projects/, e.g. '/projects/task-management.png'
};

export const projects: Project[] = [
  {
    title: "Task Management System",
    label: "ASP.NET Full-Stack",
    desc: "A full-stack task management application featuring 10+ REST APIs, JWT authentication, role-based authorization, and dedicated task and user management interfaces with CRUD operations and status filtering.",
    tags: [
      "C#",
      "ASP.NET Core",
      "Web API",
      "EF Core",
      "PostgreSQL",
      "Docker",
      "Vue.js 3",
      "JWT",
    ],
    github: "https://github.com/ShrivasNadiger/task_management",
    demo: "",
    video: "",
    image: "",
  },
  {
    title: "Chat CMRIT",
    label: "Generative AI & Full-Stack",
    desc: "An AI-powered chatbot integrating LLMs with MCP servers and 10+ external tools to deliver context-aware, real-time responses through a responsive conversational interface.",
    tags: [
      "React.js",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "LLM",
      "MCP",
    ],
    github: "https://github.com/ShrivasNadiger/chatcmrit-backend",
  },
  {
    title: "Dynamic RAG Orchestration",
    label: "Generative AI & RAG",
    desc: "An end-to-end RAG system with switchable LLMs and vector databases, semantic search, custom chunking, and real-time analytics for retrieval latency, generation time, source citations, and similarity scores.",
    tags: [
      "Python",
      "React.js",
      "LangChain",
      "Qdrant",
      "Pinecone",
      "Ollama",
      "RAG",
      "LLMs",
    ],
    github: "https://github.com/ShrivasNadiger/endee-rag-assistant",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C#", "Java", "SQL", "JavaScript"] },

  {
    group: "AI/ML",
    items: ["LLMs", "RAG", "LangChain", "Vector DBs", "MCP", "Local LLMs"],
  },
  {
    group: "Full Stack",
    items: [
      "Vue.js",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "ASP.NET Core",
      "EF Core",
      "FastAPI",
      "Express.js",
      "PostgreSQL",
    ],
  },
  {
    group: "CS core",
    items: ["DSA", "OOP", "DBMS", "LLD", "HLD"],
  },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "Claude Code",
      "Docker",
      "Ollama",
      "Postman",
      "IBM ACE",
    ],
  },
];
