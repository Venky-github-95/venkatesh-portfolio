export type SkillCategory =
  | "Frontend Engineering"
  | "Backend & Frameworks"
  | "Databases"
  | "Protocols & Tooling";

export interface SkillItem {
  name: string;
  logoKey: string;
  category: SkillCategory;
  role: string;
}

export interface FeaturedProjectItem {
  id: "image-healer" | "chatbot-ai" | "pentest-tools" | "telemedicine";
  title: string;
  repoName: string;
  tagline: string;
  category: string;
  description: string;
  problemSolved: string;
  contribution: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  demoNote: string;
}

export interface OtherProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  domain: string;
  isPrimary?: boolean;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  category: "AI & Engineering" | "Core Technical" | "Internships & Workshops";
}

export const DEVELOPER = {
  name: "Venkatesh M",
  initials: "VM",
  role: "Full-Stack Web Developer",
  company: "Pixel Web Solutions",
  employmentPeriod: "June 16, 2025 – November 30, 2026",
  email: "venkateshmurugesan9503@gmail.com",
  phone: "+91 9360112564",
  github: "https://github.com/Venky-github-95",
  linkedin: "https://www.linkedin.com/in/venkateshmdev/",
  resumePath: "/Venkatesh_M_Web_Developer_Resume.pdf",
  profileImage: "/images/venky-profile.png",
  heroIntro:
    "Full-Stack Web Developer experienced in FinTech and Cryptocurrency platforms, real-time trading dashboards, automated trading systems, REST APIs, and responsive full-stack web applications.",
  aboutParagraphs: [
    "I am a Full-Stack Web Developer with professional experience building production FinTech and Cryptocurrency platforms at Pixel Web Solutions alongside full-stack MERN and PHP/Laravel applications.",
    "My work spans responsive frontend interfaces, backend API architecture, WebSocket-driven live market streams, automated trading dashboards, and Telegram Mini Apps—combining clean engineering with reliable real-time user experiences.",
  ],
};

export const SKILLS: SkillItem[] = [
  // Frontend Engineering
  { name: "JavaScript", logoKey: "javascript", category: "Frontend Engineering", role: "Async logic & ES6+ state" },
  { name: "React.js", logoKey: "react", category: "Frontend Engineering", role: "Modular UI & hooks" },
  { name: "Next.js", logoKey: "nextjs", category: "Frontend Engineering", role: "App Router & static export" },
  { name: "HTML", logoKey: "html5", category: "Frontend Engineering", role: "Semantic web structure" },
  { name: "CSS", logoKey: "css3", category: "Frontend Engineering", role: "Responsive grid & motion" },
  { name: "Bootstrap", logoKey: "bootstrap", category: "Frontend Engineering", role: "Component grid layouts" },
  // Backend & Frameworks
  { name: "Node.js", logoKey: "nodejs", category: "Backend & Frameworks", role: "Event-driven runtime" },
  { name: "Express.js", logoKey: "express", category: "Backend & Frameworks", role: "REST services & middleware" },
  { name: "PHP", logoKey: "php", category: "Backend & Frameworks", role: "Server-side web logic" },
  { name: "Laravel", logoKey: "laravel", category: "Backend & Frameworks", role: "FinTech APIs & MVC backends" },
  { name: "Python", logoKey: "python", category: "Backend & Frameworks", role: "Backend scripting & vision" },
  // Databases
  { name: "MongoDB", logoKey: "mongodb", category: "Databases", role: "Document schemas & search" },
  { name: "MySQL", logoKey: "mysql", category: "Databases", role: "Relational transactions" },
  // Protocols & Tooling
  { name: "REST APIs", logoKey: "rest", category: "Protocols & Tooling", role: "Structured endpoints & auth" },
  { name: "WebSockets", logoKey: "websockets", category: "Protocols & Tooling", role: "Live order books & tickers" },
  { name: "Git", logoKey: "git", category: "Protocols & Tooling", role: "Version control & branching" },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    company: "Pixel Web Solutions",
    role: "Web Developer / Full-Stack Web Developer",
    period: "June 16, 2025 – November 30, 2026",
    domain: "FinTech & Cryptocurrency Software Development",
    isPrimary: true,
    summary:
      "Built and maintained FinTech and cryptocurrency exchange applications, contributing across real-time trading interfaces, Firefox.VIP platform modules, automated trading systems, admin dashboards, and Telegram Mini Apps.",
    contributions: [
      "Contributed to Firefox.VIP (referenced as Firefox.vap), a full-featured cryptocurrency exchange platform supporting personal and business accounts.",
      "Developed Spot and Futures trading interfaces with live cryptocurrency price updates and real-time order books.",
      "Built unified dashboard workflows covering balances, deposits, withdrawals, internal transfers, and transaction history.",
      "Worked on automated trading systems, Copy Trading workflows, and portfolio management interfaces.",
      "Integrated WebSocket streams for low-latency market feeds alongside REST API integrations and exchange backend endpoints.",
      "Developed Telegram Mini Apps and operational admin dashboards for monitoring users, trades, and KYC/AML/KYT workflows.",
    ],
    technologies: [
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
  {
    company: "Greenwill Techs",
    role: "Web Development Intern",
    period: "2025",
    domain: "SEO Automation & API Integration",
    summary:
      "Assisted with technical SEO automation workflows, third-party API integration, and Facebook lead management pipelines.",
    contributions: [
      "Built automated lead-capture integrations and backend API connectors.",
      "Supported SEO optimization workflows and structured web reporting.",
    ],
    technologies: ["JavaScript", "REST APIs", "PHP", "MySQL"],
  },
  {
    company: "Maxelerator Foundation",
    role: "Backend Development Intern",
    period: "2023",
    domain: "PHP & CodeIgniter Backend",
    summary:
      "Gained hands-on backend engineering experience building server-rendered modules and database integrations with CodeIgniter.",
    contributions: [
      "Implemented MVC controllers, form validation, and MySQL queries in CodeIgniter (PHP).",
    ],
    technologies: ["PHP", "CodeIgniter", "MySQL", "HTML", "CSS"],
  },
  {
    company: "Astro Web Solution",
    role: "Frontend Web Development Intern",
    period: "2021",
    domain: "Frontend Web Technologies",
    summary:
      "Completed foundational web development training focused on responsive layouts and interactive frontend components.",
    contributions: [
      "Built responsive multi-device web pages using semantic HTML, CSS, and JavaScript.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
];

export const FIREFOX_VIP_HIGHLIGHT = {
  title: "Firefox.VIP",
  aliasNote: "Referenced as Firefox.vap",
  subtitle: "Full-Featured Cryptocurrency Exchange Platform — Pixel Web Solutions",
  description:
    "Worked across multiple core modules of the Firefox.VIP cryptocurrency exchange platform—delivering unified account dashboards, real-time trading views, asset transfer flows, and administrative controls for personal and business users.",
  capabilities: [
    "Unified balance overview, deposits, withdrawals & internal transfers",
    "Spot trading workflows for personal & business exchange accounts",
    "KYC, AML & KYT onboarding and compliance verification flows",
    "Dedicated trade wallets, API key access & referral program modules",
  ],
};

export const FINTECH_SPECIALIZATIONS = [
  {
    key: "exchange",
    label: "Cryptocurrency Exchange Platforms",
    detail: "End-to-end exchange account panels, wallet balances, deposit/withdrawal & internal transfer flows.",
  },
  {
    key: "spot-futures",
    label: "Spot & Futures Trading Interfaces",
    detail: "Order entry tickets, market/limit execution UIs, pair switchers, and trading pair telemetry.",
  },
  {
    key: "orderbook",
    label: "Real-Time Order Books & Live Prices",
    detail: "WebSocket-driven bid/ask depth ladders and live cryptocurrency ticker synchronization.",
  },
  {
    key: "automation",
    label: "Automated Trading & Copy Trading",
    detail: "Interfaces for strategy automation, copy-trading allocation, and execution monitoring.",
  },
  {
    key: "portfolio",
    label: "Portfolio Management & Transaction History",
    detail: "Real-time asset breakdowns, ledger filtering, and detailed transaction audit trails.",
  },
  {
    key: "admin-tma",
    label: "Admin Dashboards & Telegram Mini Apps",
    detail: "Operational control dashboards alongside lightweight Telegram Mini App trading experiences.",
  },
];

export const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: "image-healer",
    title: "Image Healer",
    repoName: "Image-Healer-Img-Editing-Tools-",
    tagline: "Multi-Module Web Image Processing & PDF Utility Suite",
    category: "Full-Stack Utility · PHP & MySQL",
    description:
      "A web-based image processing software suite combining five core editing and conversion utilities—cropping, resizing, compression, visual filtering, and image-to-PDF conversion—inside an authenticated browser workflow.",
    problemSolved:
      "Eliminates switching between fragmented desktop apps or multiple single-purpose websites for everyday image resizing, compression, filters, and PDF bundling.",
    contribution:
      "Designed and implemented the five modular processing tools (Img_cropper, HW_changer, Img_editor, Img_to_pdf) alongside PHP/MySQL authentication (`login_form` & `img_healer_db.sql`).",
    features: [
      "Image Cropper (`Img_cropper`) with aspect-ratio framing and subject focus",
      "Height/Width Changer & Compressor (`HW_changer`) supporting lossy/lossless optimization",
      "Image Filters (`Img_editor`) for brightness, contrast, saturation, blur & sharpening",
      "Image-to-PDF Converter (`Img_to_pdf`) merging single or multiple images into PDFs",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    githubUrl: "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    demoNote: "Local PHP / XAMPP Server App",
  },
  {
    id: "chatbot-ai",
    title: "ChatBot Using React",
    repoName: "ChatBot-Using-React",
    tagline: "AI Conversational Assistant with React & Express Gemini Proxy",
    category: "Full-Stack AI · React & Express",
    description:
      "An interactive AI chatbot application pairing a React conversational UI with an Express.js backend service powered by Google's Generative AI SDK (`gemini-1.5-flash`).",
    problemSolved:
      "Provides a clean browser chat experience while keeping third-party AI API keys isolated on a dedicated Node/Express server instead of exposing credentials on the client.",
    contribution:
      "Built the React `Chatbot` chat interface with loading states and history tracking, and engineered the Express `POST /chat` endpoint integrating `@google/generative-ai`.",
    features: [
      "Real-time message thread with user/bot role formatting and typing indicator",
      "Express.js `/chat` REST endpoint using `@google/generative-ai` (`gemini-1.5-flash`)",
      "Secure environment-variable configuration (`GOOGLE_API_KEY`) via `dotenv` & CORS",
      "Axios client-server request handling with resilient error fallback messages",
    ],
    technologies: ["React.js", "Express.js", "Node.js", "JavaScript", "REST APIs"],
    githubUrl: "https://github.com/Venky-github-95/ChatBot-Using-React",
    demoNote: "Requires Gemini API Key",
  },
  {
    id: "pentest-tools",
    title: "Penetration Testing Tools Comparison",
    repoName: "Penetration-Testing-Tools-Using-MERN-STACK",
    tagline: "Security Scanner Evaluation & Vulnerability Dashboard",
    category: "Cybersecurity · TypeScript & MERN",
    description:
      "A full-stack MERN + TypeScript web application built to execute, evaluate, and compare leading vulnerability scanners—OWASP ZAP, VirusTotal, and URLScan.io—from one unified dashboard.",
    problemSolved:
      "Helps developers and security testers compare accuracy, scan speed, and severity detection across multiple security engines without manually inspecting separate scanner consoles.",
    contribution:
      "Architected the TypeScript/React/Vite frontend (`Owasp.tsx`, `Virustotal.tsx`, `Urlscan.tsx`, `ToolComparison.tsx`, `SecurityReports.tsx`) and Express/MongoDB backend with JWT auth.",
    features: [
      "Dedicated scanner integrations for OWASP ZAP, VirusTotal, and URLScan.io APIs",
      "Interactive `ToolComparison` dashboard with severity breakdowns (Low/Medium/High)",
      "JWT + bcrypt authenticated scan history stored in MongoDB",
      "Exportable vulnerability scan reports in PDF and CSV formats",
    ],
    technologies: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
    demoNote: "Requires Scanner API Keys",
  },
  {
    id: "telemedicine",
    title: "Telemedicine Platform",
    repoName: "TeleMedicine-Using-MERN",
    tagline: "Digital Healthcare Portal for Patients, Doctors & Admins",
    category: "Healthcare · MERN Stack",
    description:
      "A full-stack digital healthcare platform connecting patients, doctors, and administrators with appointment scheduling, digital prescriptions, medical records, and integrated doctor–patient messaging.",
    problemSolved:
      "Centralizes remote consultations, medical record tracking, and prescription delivery into role-specific dashboards for clinics and patients.",
    contribution:
      "Built multi-role React dashboards (`AdminDashboard`, `UserDashboard`, `DoctorPrescriptionForm`, `MedicalRecordsPage`, `DoctorMessagePage`) backed by Express/MongoDB REST routes.",
    features: [
      "Role-based flows for Patients, Doctors, and Admins across 7 Express API route modules",
      "Appointment booking and management (`appointments.js`, `ViewAppointment.js`)",
      "Digital medical records & doctor prescription creation (`medicalRecords.js`, `prescriptions.js`)",
      "Built-in patient–doctor messaging module (`message.js`, `Messaging.js`)",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
    demoNote: "Full-Stack MERN Portal",
  },
];

export const OTHER_PROJECTS: OtherProjectItem[] = [
  {
    id: "guardianx-mfa",
    title: "Unified MFA System (GuardianX)",
    category: "Security & Authentication",
    description:
      "Multi-factor authentication web system designed for high-security applications and sensitive financial workflows, combining React, Node.js, MongoDB, and Python verification modules.",
    highlights: [
      "Multi-step authentication workflows for sensitive transaction platforms",
      "Full-stack React & Node.js orchestration with Python verification support",
    ],
    technologies: ["React.js", "Node.js", "MongoDB", "Python"],
  },
  {
    id: "car-seo-website",
    title: "Car SEO Website",
    category: "Search & Full-Stack MERN",
    description:
      "Search-optimized automotive listing platform implementing MongoDB Atlas `$search` aggregation, `compromise` NLP query processing, attribute filters, and Multer image uploads.",
    highlights: [
      "Text-indexed & Atlas `$search` filtering across brand, fuel type, seats, and price",
      "Express + Mongoose backend paired with NLP query parsing (`compromise`)",
    ],
    technologies: ["React.js", "Express.js", "MongoDB", "Bootstrap"],
    githubUrl: "https://github.com/Venky-github-95/Car-SEO-Website",
  },
  {
    id: "yoga-website",
    title: "Yoga Studio Web App",
    category: "Frontend Architecture",
    description:
      "Responsive React studio showcase featuring class difficulty filters, instructor profiles, testimonials, and interactive schedule layouts.",
    highlights: [
      "Modular React page architecture (`Layout`, `Navigation`, filterable class grid)",
      "Interactive class booking flow and schedule views",
    ],
    technologies: ["React.js", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/Venky-github-95/Yoga-Website-Using-Template",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc Computer Science",
    institution: "Thiagarajar College",
    location: "Madurai",
    period: "2023 – 2025",
    score: "83% Aggregate",
    note: "Executive Committee Member – PG Computer Science (2023–2024)",
  },
  {
    degree: "B.Sc Information Technology",
    institution: "The Madura College",
    location: "Madurai",
    period: "2020 – 2023",
    score: "85.3% Aggregate",
    note: "Recognized as Rank Holder in Undergraduate Studies",
  },
  {
    degree: "Higher Secondary School",
    institution: "VHN Higher Secondary School",
    location: "Madurai",
    period: "2018 – 2019",
    score: "70.3% Aggregate",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Claude Academy: AI Fluency – Framework and Foundations",
    issuer: "Claude Academy (Anthropic)",
    category: "AI & Engineering",
  },
  {
    title: "Claude Academy: Introduction to Claude Cowork",
    issuer: "Claude Academy (Anthropic)",
    category: "AI & Engineering",
  },
  {
    title: "Claude Academy: Claude 101",
    issuer: "Claude Academy (Anthropic)",
    category: "AI & Engineering",
  },
  {
    title: "CSS – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    category: "Core Technical",
  },
  {
    title: "Git – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    category: "Core Technical",
  },
  {
    title: "MongoDB Certification",
    issuer: "Thiagarajar College, Madurai",
    year: "2024",
    category: "Core Technical",
  },
  {
    title: "Web Development Internship — Greenwill Techs",
    issuer: "Greenwill Techs, Madurai",
    year: "2025",
    category: "Internships & Workshops",
  },
  {
    title: "Web Development Internship — Maxelerator Foundation",
    issuer: "Maxelerator Foundation, Madurai",
    year: "2023",
    category: "Internships & Workshops",
  },
  {
    title: "Metaverse Workshop Training",
    issuer: "Thiagarajar College, Madurai",
    year: "2024",
    category: "Internships & Workshops",
  },
];

export const ACHIEVEMENTS = [
  "Rank Holder in Undergraduate Studies (B.Sc IT, 2020–2023)",
  "2nd Place — C Debugging Competition at The American College, Madurai (2024)",
  "YUKTHI Innovation Challenge Participant — Thiagarajar College, Madurai (2024)",
  "Executive Committee Member — Department of PG Computer Science (2023–2024)",
];
