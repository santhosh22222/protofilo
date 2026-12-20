export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export interface Project {
  id: string;
  code: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  coreFocus: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  accent?: string;
}

export interface SkillTab {
  id: string;
  registry: string;
  subtitle: string;
  label: string;
  headline: string;
  description: string;
  items: {
    name: string;
    icon: string;
    role: string;
  }[];
}

export interface Commitment {
  code: string;
  title: string;
  standard: string;
  outcome: string;
  icon: "search" | "zap" | "shield";
}

export const SITE = {
  firstName: "SANTHOSH",
  lastName: "DONTHU",
  fullName: "Santhosh Donthu",
  role: "Full-Stack & GenAI Engineer",
  heroBio:
    "Co-Founder & CTO (B.Tech CSE '26) who built and launched Tenlly solo from 0→1 to 2,000+ customers and 1,500+ delivered orders. Shipping production Django/PostgreSQL backends, React/Next.js web apps, Flutter mobile apps, and LLM-powered systems.",
  heroChips: [
    "2,000+ Customers",
    "1,500+ Orders Shipped",
    "Full-Stack + Flutter",
    "Generative AI & LLMs",
  ],
  location: "Bengaluru, India",
  locationTag: "Based in Bengaluru, India",
  coordinates: "Bengaluru // 12.97° N",
  email: "donthusanthoshkumar@gmail.com",
  phone: "+91 9030844731",
  github: "https://github.com/santhosh22222",
  linkedin: "https://www.linkedin.com/in/donthu-santhosh-a1222432b/",
  ventureUrl: "https://tenlly.in/",
  ventureName: "Tenlly",
  resumePath: asset("/Santhosh_Donthu_Resume.pdf"),
  tagline: "Full-Stack · Mobile · Generative AI",
  footerSummary:
    "Engineering production platforms, real-time backends, and LLM-powered workflows from 0→1.",
};

export const PROJECTS: Project[] = [
  {
    id: "tenlly",
    code: "PROJECT_01",
    title: "Tenlly",
    category: "10-Min Food Delivery Startup",
    shortDescription:
      "Co-founded and built solo end-to-end — scaled to 2,000+ customers & 1,500+ orders within 1 month.",
    description:
      "A production 10-minute cloud kitchen and food delivery platform built completely solo as Co-Founder & CTO. Engineered the customer storefront, cross-platform Flutter apps on Google Play & App Store, and high-concurrency order pipeline serving Bengaluru.",
    highlights: [
      "Scaled to 2,000+ customers and 1,500+ delivered orders in month 1",
      "Cross-platform Flutter customer & driver apps shipped to Play Store & App Store",
      "Next.js / TypeScript web storefront & Cloudflare R2 media storage",
    ],
    coreFocus: "0→1 Startup Architecture & Cross-Platform Delivery",
    tech: ["Django", "PostgreSQL", "Flutter", "Next.js"],
    image: asset("/images/tenlly.jpg"),
    liveUrl: "https://tenlly.in/",
  },
  {
    id: "tenlly-ops",
    code: "PROJECT_02",
    title: "Tenlly Ops & Dispatch",
    category: "Real-Time Logistics Engine",
    shortDescription:
      "WebSocket order tracking, atomic driver dispatch, Razorpay payments, MSG91 OTP & React kitchen panel.",
    description:
      "The real-time operational backbone powering Tenlly kitchens and delivery partners. Combines Django Channels WebSockets, PostgreSQL row-level locking (select_for_update), automated rider assignment, and a live React.js kitchen operations dashboard.",
    highlights: [
      "Row-level locking (select_for_update) prevents race conditions on dispatch",
      "Live order tracking via Django Channels WebSockets & Firebase FCM push",
      "Integrated Razorpay checkout, MSG91 OTP auth, and React.js admin console",
    ],
    coreFocus: "Concurrency Control & Real-Time Operations",
    tech: ["DRF", "Channels", "React.js", "Razorpay"],
    image: asset("/images/tenlly-ops.jpg"),
    liveUrl: "https://tenlly.in/",
  },
  {
    id: "interview-prep-ai",
    code: "PROJECT_03",
    title: "Interview Prep AI",
    category: "Generative AI Platform",
    shortDescription:
      "Multi-mode AI interview coach powered by Groq LLMs with token tracking & Markdown/JSON export.",
    description:
      "An intelligent interview coaching workspace supporting Technical, HR, Non-Tech, and Mixed modes powered by Groq-hosted models (LLaMA 3, Mixtral, Gemma). Features Google OAuth/JWT authentication, real-time token tracking, and persistent chat history in MongoDB.",
    highlights: [
      "Supports Technical, HR, Non-Tech, and Mixed interview modes",
      "Groq LLM inference (LLaMA 3, Mixtral, Gemma) with token usage tracking",
      "Email + Google OAuth/JWT auth, MongoDB history & Markdown/JSON export",
    ],
    coreFocus: "Streaming LLM UX & Multi-Model Orchestration",
    tech: ["Python", "Streamlit", "Groq LLMs", "MongoDB"],
    image: asset("/images/interview-prep-ai.jpg"),
    githubUrl: "https://github.com/santhosh22222/Interview-Prep-AI",
  },
  {
    id: "stalkx",
    code: "PROJECT_04",
    title: "Stalkx",
    category: "Stock Trading Simulator",
    shortDescription:
      "Real-time portfolio tracking, leaderboards, dashboards & an LLM chatbot scoped to market queries.",
    description:
      "A full-stack stock trading simulator designed for learning market dynamics without capital risk. Combines live portfolio dashboards, competitive leaderboards, search-history persistence, secure session management, and a domain-scoped LLM market assistant.",
    highlights: [
      "Real-time portfolio valuation, leaderboards, and personalized dashboards",
      "Domain-scoped LLM chatbot answering stock-market queries",
      "Secure authentication, session management & search history tracking",
    ],
    coreFocus: "Financial UX & Domain-Scoped AI Assistant",
    tech: ["React", "SQL", "ML", "LLM"],
    image: asset("/images/stalkx.jpg"),
    githubUrl: "https://github.com/santhosh22222",
  },
  {
    id: "sourcesys-ai",
    code: "PROJECT_05",
    title: "GenAI Suite @ Sourcesys",
    category: "Applied LLM Engineering",
    shortDescription:
      "3 deployed AI apps including a shopping assistant & coaching bot with real-time streaming on Render.",
    description:
      "Built and shipped during my Generative AI Engineer Internship at Sourcesys Technologies. Delivered three production LLM applications featuring token-by-token streaming, dual MongoDB/SQLite schemas, Google OAuth + JWT auth, and REST APIs deployed on Render.",
    highlights: [
      "Built & deployed 3 AI applications with real-time streaming responses",
      "Implemented Email + Google OAuth and JWT authentication pipelines",
      "Designed MongoDB and SQLite schemas with React/Streamlit frontends",
    ],
    coreFocus: "Rapid AI Prototyping & Production Deployment",
    tech: ["Groq API", "React", "MongoDB", "Render"],
    image: asset("/images/sourcesys-ai.jpg"),
    githubUrl: "https://github.com/santhosh22222",
  },
  {
    id: "ocr-hmm",
    code: "PROJECT_06",
    title: "Handwritten OCR (HMM)",
    category: "Machine Learning / CV",
    shortDescription:
      "Segmentation-free character recognition pipeline using Hidden Markov Models on historical documents.",
    description:
      "A machine learning pipeline engineered to extract text from noisy handwritten historical documents without fragile character pre-segmentation. Includes image preprocessing, feature extraction, and Hidden Markov Model (HMM) sequence training and decoding.",
    highlights: [
      "End-to-end preprocessing, feature extraction & HMM classifier training",
      "Segmentation-free decoding built for degraded historical manuscripts",
      "Structured Python ML workflow evaluated across handwritten sequences",
    ],
    coreFocus: "Sequence Modeling & Classical ML Pipelines",
    tech: ["Python", "ML", "HMM", "OCR"],
    image: asset("/images/ocr-hmm.jpg"),
    githubUrl: "https://github.com/santhosh22222",
  },
];

export const TECH_TABS: SkillTab[] = [
  {
    id: "frontend",
    registry: "OPERATIONAL REGISTRY // 01",
    subtitle: "UI // Web // Cross-Platform",
    label: "FRONTEND & MOBILE",
    headline:
      "Shipping crisp web storefronts, admin consoles, and Play Store / App Store apps with React, Next.js, and Flutter.",
    description:
      "Building responsive, production-ready interfaces across web and mobile with modern TypeScript and Dart ecosystems.",
    items: [
      { name: "React.js", icon: "react", role: "Web & Admin UI" },
      { name: "Next.js", icon: "nextjs", role: "App Router & SSR" },
      { name: "TypeScript", icon: "typescript", role: "Type-Safe Frontend" },
      { name: "Tailwind CSS", icon: "tailwind", role: "Design Systems" },
      { name: "Flutter", icon: "flutter", role: "iOS & Android Apps" },
      { name: "Streamlit", icon: "streamlit", role: "AI Interfaces" },
    ],
  },
  {
    id: "backend",
    registry: "OPERATIONAL REGISTRY // 02",
    subtitle: "APIs // Databases // LLMs",
    label: "BACKEND & AI",
    headline:
      "Architecting high-concurrency Django backends, WebSocket engines, PostgreSQL schemas, and streaming LLM APIs.",
    description:
      "Focused on row-level locking, real-time order dispatch, secure OAuth/JWT flows, and multi-model Groq inference.",
    items: [
      { name: "Django & DRF", icon: "django", role: "REST APIs & ORM" },
      { name: "Channels", icon: "websocket", role: "Live WebSockets" },
      { name: "Node.js", icon: "node", role: "Express & APIs" },
      { name: "PostgreSQL", icon: "postgres", role: "Relational Data" },
      { name: "MongoDB", icon: "mongo", role: "Chat & Doc Stores" },
      { name: "Groq / LLMs", icon: "llm", role: "Streaming GenAI" },
    ],
  },
  {
    id: "tools",
    registry: "OPERATIONAL REGISTRY // 03",
    subtitle: "DevOps // Payments // Auth",
    label: "TOOLS & CLOUD",
    headline:
      "Integrating payments, OTP auth, object storage, push notifications, and zero-downtime cloud deployments.",
    description:
      "From local Git workflows to live customer transactions on Razorpay, Cloudflare R2, Firebase FCM, and Render.",
    items: [
      { name: "Git & GitHub", icon: "git", role: "Version Control" },
      { name: "Cloudflare R2", icon: "cloud", role: "Object Storage" },
      { name: "Firebase FCM", icon: "firebase", role: "Push Notifications" },
      { name: "Razorpay", icon: "payment", role: "Live Payments" },
      { name: "OAuth / JWT", icon: "auth", role: "Auth & Security" },
      { name: "Render / Vercel", icon: "deploy", role: "Cloud Hosting" },
    ],
  },
];

export const COMMITMENTS: Commitment[] = [
  {
    code: "REF_CODE // 01",
    title: "ATOMIC CONCURRENCY",
    icon: "search",
    standard:
      "I avoid fragile race-condition logic in transactional flows like payments, inventory, and driver assignment.",
    outcome:
      "Row-level locked PostgreSQL transactions and verified Razorpay webhooks that stay consistent under peak order bursts.",
  },
  {
    code: "REF_CODE // 02",
    title: "0→1 AUTONOMOUS DELIVERY",
    icon: "zap",
    standard:
      "I own the entire vertical slice — from schema design and WebSocket APIs to Play Store, App Store, and web deploys.",
    outcome:
      "End-to-end production systems shipped solo and proven with 2,000+ real customers and 1,500+ delivered orders.",
  },
  {
    code: "REF_CODE // 03",
    title: "PRODUCTION-GRADE AI",
    icon: "shield",
    standard:
      "I treat LLM apps like real software — never raw unguarded prompts without auth, persistence, or observability.",
    outcome:
      "Streaming AI experiences with Google OAuth/JWT, token usage tracking, MongoDB history, and clean export workflows.",
  },
];

export const EXPERIENCE = [
  {
    role: "Co-Founder & CTO (Sole Software Engineer)",
    org: "Tenlly",
    orgUrl: "https://tenlly.in/",
    period: "Jun 2026 – Dec 2026",
    bullets: [
      "Co-founded a 10-minute food delivery startup and built the entire platform solo end-to-end, scaling to 2,000+ customers and 1,500+ delivered orders within 1 month of launch.",
      "Engineered the Django, DRF, Django Channels (WebSockets), and PostgreSQL backend with row-level locking (select_for_update), automatic driver assignment, live order tracking, Razorpay payments, MSG91 OTP, Firebase FCM, and Cloudflare R2 storage.",
      "Built and shipped cross-platform Flutter customer and driver mobile apps (Google Play & App Store), Next.js / TypeScript website, and React.js kitchen operations admin panel.",
    ],
  },
  {
    role: "Generative AI Engineer Intern",
    org: "SOURCESYS TECHNOLOGIES",
    period: "Mar 2026 – Jun 2026",
    bullets: [
      "Built and deployed 3 AI applications (including a shopping assistant and Interview Prep AI coaching chatbot) using Groq/LLM APIs with real-time streaming responses.",
      "Implemented email + Google OAuth and JWT authentication, designed MongoDB and SQLite schemas, and deployed React and Python/Streamlit apps with REST APIs on Render.",
    ],
  },
];

export const EDUCATION = [
  {
    school: "Amrita School of Engineering, Bengaluru",
    degree: "Bachelor of Technology in Computer Science",
    period: "2022 – 2026",
  },
  {
    school: "Narayana Junior College, Hyderabad",
    degree: "Board of Intermediate Education, Telangana",
    period: "2020 – 2022",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    accent: "CODE",
    description: "Core programming languages used across production backends, web, mobile, and ML.",
    items: ["Python", "JavaScript", "TypeScript", "Dart", "Java", "C++", "C", "SQL", "HTML/CSS"],
  },
  {
    title: "Backend & AI",
    accent: "SYSTEMS",
    description: "High-concurrency APIs, real-time sockets, authentication, and streaming LLM pipelines.",
    items: [
      "Django",
      "Django REST Framework",
      "Django Channels",
      "WebSockets",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Groq LLMs",
      "Google OAuth",
      "JWT",
    ],
  },
  {
    title: "Frontend & Mobile",
    accent: "INTERFACES",
    description: "Responsive web apps, kitchen operations dashboards, and native-compiled mobile apps.",
    items: ["React.js", "Next.js", "Tailwind CSS", "Flutter", "Streamlit"],
  },
  {
    title: "Databases & Cloud",
    accent: "INFRA",
    description: "Persistent storage, push messaging, payment gateways, and cloud deployments.",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Cloudflare R2",
      "Firebase FCM",
      "Razorpay",
      "MSG91 OTP",
      "Git",
      "GitHub",
      "Postman",
      "Railway",
      "Render",
      "Vercel",
    ],
  },
];
