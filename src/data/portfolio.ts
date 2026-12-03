export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools & Technologies";

export interface SkillItem {
  name: string;
  logoKey: string;
  category: SkillCategory;
  note: string;
  accent: "blue" | "violet" | "emerald";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  categoryLabel: string;
  githubUrl?: string;
  availabilityNote: string;
  accent: "blue" | "violet" | "emerald" | "cyan";
}

export interface PhilosophyStep {
  step: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
  accent: "blue" | "violet" | "emerald";
}

export const DEVELOPER = {
  name: "Venkatesh M",
  initials: "VM",
  role: "Full Stack Web Developer",
  experience: "1.5+ Years",
  company: "Pixel Web Solutions",
  email: "venkateshmurugesan9503@gmail.com",
  github: "https://github.com/Venky-github-95",
  linkedin: "https://www.linkedin.com/in/venkateshmdev/",
  resumePath: "/Venkatesh_M_Web_Developer_Resume.pdf",
  profileImage: "/images/profile.jpeg",
  heroHeading: "Building Digital Experiences That Make an Impact.",
  heroDescription:
    "Transforming ideas into scalable web applications with modern technologies, clean architecture, and exceptional user experiences.",
  intro:
    "I'm a Full Stack Web Developer passionate about building scalable, high-performance web applications. With professional experience in FinTech and Cryptocurrency platforms, I specialize in developing real-time trading interfaces, backend systems, REST APIs, and interactive user experiences.",
};

export const ABOUT_STATS = [
  {
    value: "1.5+",
    label: "Years Experience",
    sublabel: "Production engineering at Pixel Web Solutions",
    accent: "blue" as const,
  },
  {
    value: "Full Stack",
    label: "Development",
    sublabel: "React, Next.js, Laravel, Node.js & Databases",
    accent: "violet" as const,
  },
  {
    value: "Multiple",
    label: "Real-World Projects",
    sublabel: "FinTech trading, security MFA, utilities & mobile",
    accent: "emerald" as const,
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    name: "HTML5",
    logoKey: "html5",
    category: "Frontend",
    note: "Semantic & accessible markup",
    accent: "blue",
  },
  {
    name: "CSS3",
    logoKey: "css3",
    category: "Frontend",
    note: "Modern layouts & micro-animations",
    accent: "blue",
  },
  {
    name: "JavaScript",
    logoKey: "javascript",
    category: "Frontend",
    note: "ES6+ async & real-time state",
    accent: "blue",
  },
  {
    name: "React.js",
    logoKey: "react",
    category: "Frontend",
    note: "Component architecture & hooks",
    accent: "blue",
  },
  {
    name: "Next.js",
    logoKey: "nextjs",
    category: "Frontend",
    note: "App Router, SSR & static export",
    accent: "violet",
  },
  {
    name: "Bootstrap",
    logoKey: "bootstrap",
    category: "Frontend",
    note: "Rapid responsive grid UIs",
    accent: "violet",
  },
  {
    name: "Tailwind CSS",
    logoKey: "tailwindcss",
    category: "Frontend",
    note: "Design systems & utility styling",
    accent: "blue",
  },
  // Backend
  {
    name: "PHP",
    logoKey: "php",
    category: "Backend",
    note: "Server-side web engineering",
    accent: "violet",
  },
  {
    name: "Laravel",
    logoKey: "laravel",
    category: "Backend",
    note: "MVC APIs, auth & FinTech backends",
    accent: "violet",
  },
  {
    name: "Node.js",
    logoKey: "nodejs",
    category: "Backend",
    note: "Event-driven API & socket services",
    accent: "emerald",
  },
  {
    name: "Express.js",
    logoKey: "express",
    category: "Backend",
    note: "REST middleware & routing",
    accent: "emerald",
  },
  {
    name: "Python",
    logoKey: "python",
    category: "Backend",
    note: "Biometric & backend automation",
    accent: "blue",
  },
  // Database
  {
    name: "MongoDB",
    logoKey: "mongodb",
    category: "Database",
    note: "NoSQL schemas & aggregation",
    accent: "emerald",
  },
  {
    name: "MySQL",
    logoKey: "mysql",
    category: "Database",
    note: "Relational modeling & transactions",
    accent: "blue",
  },
  // Tools & Technologies
  {
    name: "Git",
    logoKey: "git",
    category: "Tools & Technologies",
    note: "Branching & release workflows",
    accent: "violet",
  },
  {
    name: "GitHub",
    logoKey: "github",
    category: "Tools & Technologies",
    note: "Code review & CI/CD Actions",
    accent: "blue",
  },
  {
    name: "REST APIs",
    logoKey: "rest",
    category: "Tools & Technologies",
    note: "Contract design & validation",
    accent: "blue",
  },
  {
    name: "WebSockets",
    logoKey: "websockets",
    category: "Tools & Technologies",
    note: "Low-latency market & order streams",
    accent: "emerald",
  },
  {
    name: "API Integration",
    logoKey: "api",
    category: "Tools & Technologies",
    note: "Third-party & exchange feeds",
    accent: "violet",
  },
  {
    name: "MongoDB Compass",
    logoKey: "compass",
    category: "Tools & Technologies",
    note: "Query profiling & schema inspection",
    accent: "emerald",
  },
];

export const EXPERIENCE = [
  {
    company: "Pixel Web Solutions",
    role: "Web Developer / Full Stack Web Developer",
    duration: "1.5+ Years",
    domain: "FinTech & Cryptocurrency Platforms",
    summary:
      "Engineering high-frequency, real-time web applications across frontend trading terminals, backend service layers, and operational dashboards.",
    responsibilities: [
      "Developed and maintained modern web applications.",
      "Worked on FinTech and Cryptocurrency platforms.",
      "Developed Spot and Futures trading interfaces.",
      "Built real-time trading dashboards and order book interfaces.",
      "Integrated REST APIs and WebSocket-based live updates.",
      "Worked on automated trading systems and Telegram Mini Apps.",
      "Developed admin dashboards and portfolio management interfaces.",
      "Implemented responsive and pixel-perfect UI designs.",
      "Collaborated on frontend and backend development.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "JavaScript",
      "PHP",
      "Laravel",
      "WebSockets",
      "REST APIs",
      "MySQL",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "crypto-trading-platform",
    title: "Cryptocurrency Trading Platform",
    subtitle: "Real-Time Spot & Futures Exchange Interface",
    categoryLabel: "FinTech & Trading",
    description:
      "A cryptocurrency trading ecosystem with real-time market data, Spot and Futures trading interfaces, order books, trading dashboards, and portfolio management.",
    longDescription:
      "Engineered a multi-module cryptocurrency exchange ecosystem supporting live order-book depth updates, Spot and Futures order execution panels, candlestick market visualization, trading pair switching, and portfolio balance analytics backed by Laravel APIs and WebSocket streams.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "PHP",
      "Laravel",
      "WebSockets",
    ],
    highlights: [
      "Live WebSocket market ticker, bid/ask order book depth, and recent trade feeds",
      "Dual Spot & Futures trading modes with limit/market order execution UI",
      "Portfolio holdings overview, PnL tracking, and responsive layout across viewports",
      "REST & WebSocket integration with Laravel backend services",
    ],
    availabilityNote: "Production / Client Architecture Showcase",
    accent: "blue",
  },
  {
    id: "guardianx-mfa",
    title: "GuardianX – Unified MFA System",
    subtitle: "Multi-Modal Authentication & Biometric Security",
    categoryLabel: "Security & Identity",
    description:
      "A unified multi-factor authentication system supporting different authentication methods.",
    longDescription:
      "Designed a unified zero-trust authentication platform combining QR code challenge verification, time-based OTP workflows, and Python-assisted facial recognition verification inside a centralized security posture dashboard.",
    technologies: ["React.js", "Node.js", "MongoDB", "Python"],
    highlights: [
      "Multi-factor verification flow: QR challenge, TOTP code entry, and Face Auth",
      "Node.js API orchestration paired with Python facial verification service",
      "MongoDB security audit trail and per-method risk status monitoring",
      "Interactive MFA verification state machine with session telemetry",
    ],
    availabilityNote: "Interactive Security Architecture Preview",
    accent: "violet",
  },
  {
    id: "image-healer",
    title: "Image Healer",
    subtitle: "Browser-Based Image Processing & PDF Utility Suite",
    categoryLabel: "Web Utility Tool",
    description: "A web-based image utility application.",
    longDescription:
      "Built a full-featured web image utility suite enabling users to upload, crop, resize with custom dimensions, compress for web optimization, apply real-time visual filters, and bundle images into downloadable PDF documents with PHP & MySQL user persistence.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    highlights: [
      "Interactive image cropper and aspect-ratio dimension resizer",
      "Configurable lossy/lossless image compression workflow",
      "Real-time visual filter controls (brightness, contrast, saturation, blur)",
      "Single and multi-image to PDF conversion pipeline with MySQL auth",
    ],
    githubUrl: "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    availabilityNote: "Open Source on GitHub",
    accent: "emerald",
  },
  {
    id: "fitness-hive",
    title: "Fitness Hive",
    subtitle: "Cross-Platform Mobile Workout & Activity Companion",
    categoryLabel: "Mobile Application",
    description: "A fitness-focused mobile application.",
    longDescription:
      "Created a mobile-first fitness tracking experience with Redux-managed workout routines, daily calorie and step goal rings, activity logs, and personalized user profile tracking synced with a Node.js and MongoDB backend.",
    technologies: ["React Native", "Redux", "Node.js", "MongoDB"],
    highlights: [
      "Daily activity dashboard with step count, calorie burn, and heart-rate zones",
      "Structured workout split tracker with set/rep completion states",
      "Centralized Redux state management synced to Node.js & MongoDB REST endpoints",
      "Personal profile metrics, streak tracking, and weekly progress summaries",
    ],
    availabilityNote: "Mobile UI & Architecture Showcase",
    accent: "cyan",
  },
];

export const PHILOSOPHY_STEPS: PhilosophyStep[] = [
  {
    step: "01",
    title: "Understand the Problem",
    summary: "Clarify business constraints, user workflows, and edge cases before writing code.",
    details:
      "Every product begins with dissecting user pain points, regulatory or FinTech precision requirements, and latency expectations so engineering decisions serve real outcomes.",
    deliverable: "Scope & Technical Requirements",
  },
  {
    step: "02",
    title: "Plan the Architecture",
    summary: "Design clean data models, API contracts, and modular component boundaries.",
    details:
      "Define REST/WebSocket schemas, relational or NoSQL entities, state management patterns, and reusable UI primitives to keep the codebase maintainable as features grow.",
    deliverable: "System & Schema Blueprint",
  },
  {
    step: "03",
    title: "Build the Experience",
    summary: "Craft responsive, accessible, pixel-accurate interfaces with purposeful motion.",
    details:
      "Translate designs into modular React/Next.js components with responsive breakpoints, keyboard accessibility, and crisp micro-interactions that clarify state changes.",
    deliverable: "Responsive Frontend System",
  },
  {
    step: "04",
    title: "Integrate the Backend",
    summary: "Connect secure APIs, real-time sockets, authentication, and database persistence.",
    details:
      "Wire Laravel, Node.js, or Python endpoints, handle loading/error states gracefully, validate payloads on both sides, and stream live updates cleanly via WebSockets.",
    deliverable: "End-to-End Full Stack Flow",
  },
  {
    step: "05",
    title: "Test and Optimize",
    summary: "Audit bundle performance, layout responsiveness, and edge-case reliability.",
    details:
      "Verify cross-device rendering (desktop, tablet, mobile), eliminate unnecessary re-renders in high-frequency views, validate inputs, and run clean production builds.",
    deliverable: "Verified Production Build",
  },
  {
    step: "06",
    title: "Deliver and Improve",
    summary: "Ship cleanly, monitor real usage, and iterate based on feedback.",
    details:
      "Automate deployments via GitHub Actions, document setup clearly, and continuously refine usability, speed, and maintainability after launch.",
    deliverable: "Deployed & Iterated Product",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Claude Academy: AI Fluency – Framework and Foundations",
    issuer: "Claude Academy (Anthropic)",
    domain: "AI Engineering & Foundations",
    accent: "violet",
  },
  {
    title: "Claude Academy: Introduction to Claude Cowork",
    issuer: "Claude Academy (Anthropic)",
    domain: "AI-Assisted Workflows",
    accent: "blue",
  },
  {
    title: "Claude Academy: Claude 101",
    issuer: "Claude Academy (Anthropic)",
    domain: "Applied AI Productivity",
    accent: "cyan" as "blue",
  },
  {
    title: "CSS – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    domain: "Frontend Styling & Layout",
    accent: "blue",
  },
  {
    title: "Git – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    domain: "Version Control Systems",
    accent: "emerald",
  },
];

export const PUBLIC_GITHUB_REPOS = [
  {
    name: "Image-Healer-Img-Editing-Tools-",
    label: "Image Healer Utility",
    stack: "JavaScript / PHP / MySQL",
    url: "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
  },
  {
    name: "Penetration-Testing-Tools-Using-MERN-STACK",
    label: "Security Scanner Comparison",
    stack: "TypeScript / MERN / WebSockets",
    url: "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
  },
  {
    name: "TeleMedicine-Using-MERN",
    label: "TeleMedicine Platform",
    stack: "JavaScript / MERN Stack",
    url: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
  },
  {
    name: "ChatBot-Using-React",
    label: "Interactive React ChatBot",
    stack: "React.js / JavaScript",
    url: "https://github.com/Venky-github-95/ChatBot-Using-React",
  },
];
