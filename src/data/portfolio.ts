export type SkillLayer =
  | "Frontend"
  | "Protocols & Tooling"
  | "Backend"
  | "Databases";

export interface SkillNode {
  id: string;
  name: string;
  logoKey: string;
  layer: SkillLayer;
  summary: string;
  connectsTo: string[];
  usedIn: string[];
}

export interface FeaturedProjectDetail {
  id: "image-healer" | "chatbot-ai" | "pentest-tools" | "telemedicine";
  index: string;
  title: string;
  repoName: string;
  category: string;
  overview: string;
  problem: string;
  solution: string;
  contributions: string[];
  features: string[];
  frontendStack: string[];
  backendStack: string[];
  apisAndStorage: string[];
  technicalImplementation: string;
  githubUrl: string;
  conceptStatus: string;
}

export interface ArchiveProjectRow {
  id: string;
  year: string;
  title: string;
  category: "FinTech" | "Full-Stack" | "Security" | "AI" | "Frontend";
  summary: string;
  stack: string[];
  githubUrl?: string;
  referenceUrl?: string;
  featuredTarget?: string;
}

export interface ExperienceRecord {
  company: string;
  role: string;
  period: string;
  domain: string;
  isPrimary?: boolean;
  overview: string;
  contributions: string[];
  platforms: string[];
  technologies: string[];
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  highlight?: string;
}

export interface CertificationRecord {
  title: string;
  issuer: string;
  year?: string;
  group: "AI & Engineering" | "Core Technical" | "Internships & Workshops";
}

export const DEVELOPER = {
  name: "Venkatesh M",
  initials: "VM",
  role: "Full-Stack Web Developer",
  company: "Pixel Web Solutions",
  employmentPeriod: "16 June 2025 – 30 November 2026",
  email: "venkateshmurugesan9503@gmail.com",
  phone: "+91 9360112564",
  github: "https://github.com/Venky-github-95",
  linkedin: "https://linkedin.com/in/venkatesh-m-vk090503",
  naukri: "https://www.naukri.com/mnjuser/profile",
  resumePath: "/Venkatesh_M_Web_Developer_Resume.pdf",
  profileImage: "/images/venky-profile.png",
  location: "Madurai, Tamil Nadu, India",
  heroSummary:
    "Full-Stack Web Developer with hands-on production experience in FinTech & Cryptocurrency platforms (firefox.vip), automated trading interfaces, real-time WebSocket systems, and scalable MERN & Laravel web applications.",
  aboutStatement:
    "I build web software where real-time data accuracy, resilient backend APIs, and responsive user interfaces converge.",
  aboutBody: [
    "At Pixel Web Solutions (June 2025 – November 2026), I worked on FinTech and Cryptocurrency exchange systems including firefox.vip, Spot & Futures trading views, order books, automated trading workflows, admin dashboards, and Telegram Mini Apps.",
    "Across MERN, Next.js, and PHP/Laravel ecosystems, I focus on clean component architecture, structured REST & WebSocket integrations, relational and NoSQL data modeling, and continuous technical growth.",
  ],
};

export const SKILL_NODES: SkillNode[] = [
  // Frontend
  {
    id: "html",
    name: "HTML",
    logoKey: "html5",
    layer: "Frontend",
    summary: "Accessible semantic document structure",
    connectsTo: ["css", "js", "bootstrap"],
    usedIn: ["Image Healer", "Yoga Studio Web App"],
  },
  {
    id: "css",
    name: "CSS",
    logoKey: "css3",
    layer: "Frontend",
    summary: "Responsive grid, Flexbox & motion styling",
    connectsTo: ["html", "bootstrap", "react"],
    usedIn: ["Image Healer", "Telemedicine Platform", "Car SEO Website"],
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    logoKey: "bootstrap",
    layer: "Frontend",
    summary: "Rapid responsive layout & utility grids",
    connectsTo: ["html", "css", "js"],
    usedIn: ["Car SEO Website", "Astro Web Solution Internship"],
  },
  {
    id: "js",
    name: "JavaScript",
    logoKey: "javascript",
    layer: "Frontend",
    summary: "ES6+ async execution & browser state",
    connectsTo: ["react", "nextjs", "nodejs", "rest", "ws"],
    usedIn: ["firefox.vip", "ChatBot AI", "Telemedicine Platform", "Image Healer"],
  },
  {
    id: "react",
    name: "React.js",
    logoKey: "react",
    layer: "Frontend",
    summary: "Component architecture, hooks & stateful UIs",
    connectsTo: ["js", "nextjs", "rest", "ws", "express"],
    usedIn: ["firefox.vip", "Penetration Testing Tools", "Telemedicine Platform", "ChatBot AI"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    logoKey: "nextjs",
    layer: "Frontend",
    summary: "App Router, SSR & static export builds",
    connectsTo: ["react", "js", "rest", "ws"],
    usedIn: ["FinTech Dashboards", "Portfolio Architecture"],
  },
  // Protocols & Tooling
  {
    id: "rest",
    name: "REST APIs",
    logoKey: "rest",
    layer: "Protocols & Tooling",
    summary: "Structured JSON endpoints, auth & validation",
    connectsTo: ["react", "nextjs", "nodejs", "express", "laravel", "php"],
    usedIn: ["firefox.vip", "Telemedicine Platform", "Penetration Testing Tools", "ChatBot AI"],
  },
  {
    id: "ws",
    name: "WebSockets",
    logoKey: "websockets",
    layer: "Protocols & Tooling",
    summary: "Bi-directional live market & status streams",
    connectsTo: ["react", "nextjs", "nodejs", "laravel"],
    usedIn: ["firefox.vip", "Crypto Order Books", "Penetration Testing Tools"],
  },
  {
    id: "git",
    name: "Git",
    logoKey: "git",
    layer: "Protocols & Tooling",
    summary: "Version control, branching & release workflows",
    connectsTo: ["react", "nodejs", "laravel", "php"],
    usedIn: ["All GitHub Repositories", "Pixel Web Solutions"],
  },
  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    logoKey: "nodejs",
    layer: "Backend",
    summary: "Event-driven server runtime & API services",
    connectsTo: ["express", "rest", "ws", "mongodb"],
    usedIn: ["Penetration Testing Tools", "Telemedicine Platform", "ChatBot AI", "Car SEO Website"],
  },
  {
    id: "express",
    name: "Express.js",
    logoKey: "express",
    layer: "Backend",
    summary: "REST middleware, routing & AI/security proxies",
    connectsTo: ["nodejs", "rest", "mongodb"],
    usedIn: ["ChatBot AI", "Penetration Testing Tools", "Telemedicine Platform", "Car SEO Website"],
  },
  {
    id: "php",
    name: "PHP",
    logoKey: "php",
    layer: "Backend",
    summary: "Server-side controllers & image processing workflows",
    connectsTo: ["laravel", "mysql", "rest"],
    usedIn: ["firefox.vip", "Image Healer", "Maxelerator Foundation"],
  },
  {
    id: "laravel",
    name: "Laravel",
    logoKey: "laravel",
    layer: "Backend",
    summary: "MVC architecture, queues & FinTech APIs",
    connectsTo: ["php", "mysql", "rest", "ws"],
    usedIn: ["Pixel Web Solutions FinTech Systems", "firefox.vip"],
  },
  {
    id: "python",
    name: "Python",
    logoKey: "python",
    layer: "Backend",
    summary: "Backend scripting & verification services",
    connectsTo: ["rest", "mongodb"],
    usedIn: ["Unified MFA System (GuardianX)"],
  },
  // Databases
  {
    id: "mongodb",
    name: "MongoDB",
    logoKey: "mongodb",
    layer: "Databases",
    summary: "NoSQL collections, Atlas $search & schemas",
    connectsTo: ["nodejs", "express", "python"],
    usedIn: ["Penetration Testing Tools", "Telemedicine Platform", "Car SEO Website", "Unified MFA System"],
  },
  {
    id: "mysql",
    name: "MySQL",
    logoKey: "mysql",
    layer: "Databases",
    summary: "Relational schemas, ledgers & auth persistence",
    connectsTo: ["php", "laravel"],
    usedIn: ["firefox.vip", "Image Healer", "FinTech Transaction Ledgers"],
  },
];

export const FIREFOX_VIP_DATA = {
  name: "firefox.vip",
  referenceUrl: "https://firefox.vip",
  company: "Pixel Web Solutions",
  roleLabel: "FinTech & Cryptocurrency Platform Contribution",
  headline: "Unified Crypto Payment Gateway & Spot Exchange Ecosystem",
  summary:
    "Worked across multiple modules of the firefox.vip platform—supporting personal and business cryptocurrency accounts with unified balance tracking, deposits, withdrawals, internal transfers, spot trading views, LHU ecosystem utility integration, and compliance workflows.",
  verifiedModules: [
    {
      id: "personal-business",
      title: "Personal & Business Accounts",
      detail:
        "Dual account experience enabling individuals to transfer/convert assets and merchants to generate crypto payment links and accept digital payments.",
    },
    {
      id: "unified-wallet",
      title: "Unified Dashboard & Transfers",
      detail:
        "Centralized interface consolidating wallet balances, deposits, withdrawals, internal peer-to-peer transfers, and transaction history.",
    },
    {
      id: "spot-lhu",
      title: "Spot Trading & LHU Ecosystem",
      detail:
        "Spot trading workflows, live cryptocurrency price updates, dedicated trade wallets, and platform utility token (LHU) integration.",
    },
    {
      id: "kyc-telegram",
      title: "KYC/AML/KYT & Telegram Access",
      detail:
        "Compliance verification flows (KYC, AML, KYT), referral modules, API access, and Telegram sign-in / real-time activity notifications.",
    },
  ],
};

export const WORK_EXPERIENCE: ExperienceRecord[] = [
  {
    company: "Pixel Web Solutions",
    role: "Web Developer / Full-Stack Web Developer",
    period: "16 June 2025 – 30 November 2026",
    domain: "FinTech & Cryptocurrency Development",
    isPrimary: true,
    overview:
      "Developed, integrated, and maintained production FinTech and cryptocurrency software systems—bridging real-time trading frontends, payment gateway modules, automated trading tools, and backend APIs.",
    platforms: [
      "firefox.vip Crypto Exchange & Payment Gateway",
      "Spot & Futures Trading Terminals",
      "Automated & Copy Trading Dashboards",
      "Telegram Mini Apps & Admin Consoles",
    ],
    contributions: [
      "Built and maintained core frontend & backend modules for the firefox.vip cryptocurrency platform across personal and business account flows.",
      "Implemented Spot and Futures trading interfaces featuring real-time order books, live cryptocurrency price feeds, and order execution controls.",
      "Integrated WebSocket streams and REST APIs to synchronize live market prices, portfolio balances, and transaction history without page reloads.",
      "Contributed to automated trading systems, Copy Trading views, and portfolio management dashboards.",
      "Developed operational admin dashboards for user/trade oversight and compliance flows (KYC/AML/KYT), alongside Telegram Mini App interfaces.",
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
    overview:
      "Assisted with technical SEO automation, REST API integration, and Facebook lead management pipelines.",
    platforms: ["Lead Management & SEO Tooling"],
    contributions: [
      "Connected third-party lead webhooks and REST endpoints into structured management workflows.",
      "Supported SEO automation scripts and technical metadata improvements.",
    ],
    technologies: ["JavaScript", "PHP", "REST APIs", "MySQL"],
  },
  {
    company: "Maxelerator Foundation",
    role: "Backend Development Intern",
    period: "2023",
    domain: "PHP & CodeIgniter Backend",
    overview:
      "Developed server-side application modules and relational database queries using CodeIgniter (PHP).",
    platforms: ["CodeIgniter Web Modules"],
    contributions: [
      "Implemented MVC controllers, validation rules, and MySQL CRUD workflows in CodeIgniter.",
    ],
    technologies: ["PHP", "CodeIgniter", "MySQL", "HTML", "CSS"],
  },
  {
    company: "Astro Web Solution",
    role: "Frontend Web Development Intern",
    period: "2021",
    domain: "Responsive Web Development",
    overview:
      "Built foundational multi-device web pages and interactive UI components.",
    platforms: ["Responsive Web Interfaces"],
    contributions: [
      "Translated layout designs into responsive HTML, CSS, and JavaScript pages.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
];

export const FEATURED_PROJECTS: FeaturedProjectDetail[] = [
  {
    id: "image-healer",
    index: "01",
    title: "Image Healer",
    repoName: "Image-Healer-Img-Editing-Tools-",
    category: "PHP & MySQL Web Utility",
    overview:
      "A browser-based image processing suite uniting five practical manipulation and export utilities behind user authentication.",
    problem:
      "Everyday workflows like cropping, dimension resizing, file-size compression, visual filtering, and PDF bundling often force users across disconnected websites.",
    solution:
      "Consolidated all five utilities into one cohesive PHP/MySQL web application (`Img_cropper`, `HW_changer`, `Img_editor`, `Img_to_pdf`, and `login_form`) with instant visual controls.",
    contributions: [
      "Built all five core image utility modules (`Img_cropper`, `HW_changer`, `Img_editor`, `Img_to_pdf`) inside `Image_Healer/`.",
      "Implemented user authentication backed by PHP and MySQL (`img_healer_db.sql`).",
      "Created interactive client-side preview controls for aspect ratios, compression quality, visual filters, and multi-image PDF export.",
    ],
    features: [
      "Aspect-ratio & custom framing Image Cropper",
      "Height/Width Resizer with lossy & lossless compression options",
      "Brightness, contrast, saturation & blur Image Filters",
      "Single and multi-image to PDF conversion pipeline",
    ],
    frontendStack: ["HTML", "CSS", "JavaScript"],
    backendStack: ["PHP"],
    apisAndStorage: ["MySQL (img_healer_db.sql)"],
    technicalImplementation:
      "Organized into isolated module directories under `Image_Healer/` with shared session authentication and XAMPP-ready MySQL schema.",
    githubUrl:
      "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    conceptStatus: "Interactive Concept Preview (Verified Repo Modules)",
  },
  {
    id: "chatbot-ai",
    index: "02",
    title: "ChatBot Using React",
    repoName: "ChatBot-Using-React",
    category: "AI Conversational App · React & Express",
    overview:
      "A full-stack conversational AI web app connecting a React chat interface to an Express.js server powered by Google Gemini (`gemini-1.5-flash`).",
    problem:
      "Calling generative AI APIs directly from browser JavaScript exposes private API keys and complicates request orchestration.",
    solution:
      "Decoupled the frontend React `Chatbot` component from a dedicated Express.js `POST /chat` proxy service that secures `GOOGLE_API_KEY` via environment variables.",
    contributions: [
      "Developed the React `Chatbot.js` interface managing chat history arrays, loading states, and Axios HTTP communication.",
      "Built the Express.js backend (`index.js`) integrating `@google/generative-ai` (`gemini-1.5-flash`) with CORS and `.env` configuration.",
    ],
    features: [
      "Real-time user/bot message thread with loading indicator",
      "Express.js `POST /chat` API route wrapping `@google/generative-ai`",
      "Server-side API key isolation using `dotenv`",
      "Graceful error handling when backend or API calls fail",
    ],
    frontendStack: ["React.js", "JavaScript", "CSS"],
    backendStack: ["Node.js", "Express.js"],
    apisAndStorage: ["Google Generative AI SDK (gemini-1.5-flash)", "REST API (/chat)"],
    technicalImplementation:
      "React posts user messages via Axios to `http://localhost:5001/chat`; Express invokes `model.generateContent(message)` and returns `{ reply }` JSON.",
    githubUrl: "https://github.com/Venky-github-95/ChatBot-Using-React",
    conceptStatus: "Interactive Concept Preview (Verified Repo Code)",
  },
  {
    id: "pentest-tools",
    index: "03",
    title: "Penetration Testing Tools Comparison",
    repoName: "Penetration-Testing-Tools-Using-MERN-STACK",
    category: "Cybersecurity Platform · TypeScript & MERN",
    overview:
      "A full-stack MERN + TypeScript application that runs and benchmarks OWASP ZAP, VirusTotal, and URLScan.io from a single security dashboard.",
    problem:
      "Security analysts and developers have to juggle separate dashboards to evaluate how different vulnerability scanners perform on accuracy, speed, and severity coverage.",
    solution:
      "Unified OWASP ZAP, VirusTotal, and URLScan.io API integrations into an authenticated TypeScript/React comparison platform with chart analytics and PDF/CSV reporting.",
    contributions: [
      "Built the React + TypeScript + Tailwind frontend (`Owasp.tsx`, `Virustotal.tsx`, `Urlscan.tsx`, `ToolComparison.tsx`, `SecurityReports.tsx`, `VulnerabilityScan.tsx`).",
      "Implemented Express backend route modules (`authroutes.js`, `owaspRoutes.js`, `virustotalRoutes.js`, `urlscanRoutes.js`, `vulnerabilityRoutes.js`) with JWT + bcrypt auth.",
    ],
    features: [
      "Live integration with OWASP ZAP, VirusTotal, and URLScan.io APIs",
      "Side-by-side `ToolComparison` severity breakdown (Low / Medium / High)",
      "JWT & bcrypt authenticated scan history persisted in MongoDB",
      "Downloadable vulnerability audit reports in PDF & CSV formats",
    ],
    frontendStack: ["React.js", "TypeScript", "Vite", "Tailwind CSS"],
    backendStack: ["Node.js", "Express.js"],
    apisAndStorage: [
      "MongoDB",
      "OWASP ZAP API",
      "VirusTotal API",
      "URLScan.io API",
      "JWT & bcrypt",
    ],
    technicalImplementation:
      "Modular Express route controllers in `penetration_backend/routes/` proxy scan jobs to each scanner API, store normalized results in MongoDB, and feed comparison charts.",
    githubUrl:
      "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
    conceptStatus: "Interactive Concept Preview (Verified Repo Code)",
  },
  {
    id: "telemedicine",
    index: "04",
    title: "Telemedicine Platform",
    repoName: "TeleMedicine-Using-MERN",
    category: "Digital Healthcare · MERN Stack",
    overview:
      "A role-based digital healthcare application connecting Patients, Doctors, and Admins for remote consultations, digital prescriptions, medical records, and messaging.",
    problem:
      "Remote care workflows often scatter appointment booking, prescription issuing, medical histories, and patient–doctor communication across disconnected tools.",
    solution:
      "Architected a unified MERN portal with dedicated dashboards (`AdminDashboard`, `UserDashboard`, `DoctorPrescriptionForm`, `MedicalRecordsPage`, `DoctorMessagePage`) backed by 7 Express route modules.",
    contributions: [
      "Built multi-role React pages for Patients, Doctors, and Admins including appointment booking, prescription forms, and medical record views.",
      "Created Express.js API routes (`auth.js`, `appointments.js`, `doctors.js`, `patients.js`, `medicalRecords.js`, `prescriptions.js`, `message.js`) connected to MongoDB.",
    ],
    features: [
      "Separate Patient, Doctor & Admin portal experiences",
      "Appointment scheduling and status views (`ViewAppointment.js`)",
      "Digital doctor prescription creation & patient medical record access",
      "Integrated patient–doctor chat messaging system (`Messaging.js`)",
    ],
    frontendStack: ["React.js", "JavaScript", "CSS"],
    backendStack: ["Node.js", "Express.js"],
    apisAndStorage: ["MongoDB (Hospital DB)", "7 Modular REST Route Suites"],
    technicalImplementation:
      "Express backend in `backend/routes/` exposes role-protected REST endpoints with seed data (`generateDoctors.js`) and connects to React pages under `hospital-frontend/src/pages/`.",
    githubUrl: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
    conceptStatus: "Interactive Concept Preview (Verified Repo Code)",
  },
];

export const PROJECT_ARCHIVE: ArchiveProjectRow[] = [
  {
    id: "firefox-vip",
    year: "2025–26",
    title: "firefox.vip — Crypto Exchange & Payment Gateway",
    category: "FinTech",
    summary:
      "Unified crypto payment gateway, personal & business accounts, spot trading, LHU token utility, KYC/AML/KYT, and Telegram integration at Pixel Web Solutions.",
    stack: ["React.js", "Next.js", "Laravel", "PHP", "WebSockets", "MySQL"],
    referenceUrl: "https://firefox.vip",
    featuredTarget: "#firefox-vip",
  },
  {
    id: "image-healer",
    year: "2024",
    title: "Image Healer",
    category: "Full-Stack",
    summary:
      "Five-module PHP & MySQL web image suite (Crop, Resize, Compress, Filters, Image-to-PDF) with user authentication.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    githubUrl:
      "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    featuredTarget: "#projects",
  },
  {
    id: "pentest-tools",
    year: "2025",
    title: "Penetration Testing Tools Comparison",
    category: "Security",
    summary:
      "TypeScript + MERN dashboard benchmarking OWASP ZAP, VirusTotal & URLScan.io with JWT auth and PDF/CSV reports.",
    stack: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl:
      "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
    featuredTarget: "#projects",
  },
  {
    id: "telemedicine",
    year: "2024",
    title: "Telemedicine Platform",
    category: "Full-Stack",
    summary:
      "MERN healthcare portal with Patient/Doctor/Admin roles, appointments, prescriptions, medical records, and messaging.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
    featuredTarget: "#projects",
  },
  {
    id: "chatbot-ai",
    year: "2024",
    title: "ChatBot Using React",
    category: "AI",
    summary:
      "React conversational interface backed by an Express.js REST proxy calling Google Gemini (`gemini-1.5-flash`).",
    stack: ["React.js", "Express.js", "Node.js", "Gemini AI"],
    githubUrl: "https://github.com/Venky-github-95/ChatBot-Using-React",
    featuredTarget: "#projects",
  },
  {
    id: "guardianx-mfa",
    year: "2024",
    title: "Unified MFA System (GuardianX)",
    category: "Security",
    summary:
      "Multi-factor authentication web system built for financial/sensitive transaction platforms using React, Node.js, MongoDB & Python.",
    stack: ["React.js", "Node.js", "MongoDB", "Python"],
  },
  {
    id: "car-seo",
    year: "2024",
    title: "Car SEO Website",
    category: "Full-Stack",
    summary:
      "Search-indexed vehicle platform using MongoDB Atlas $search aggregation, `compromise` NLP parsing, attribute filters & Multer uploads.",
    stack: ["React.js", "Express.js", "MongoDB", "Bootstrap"],
    githubUrl: "https://github.com/Venky-github-95/Car-SEO-Website",
  },
  {
    id: "yoga-studio",
    year: "2024",
    title: "Yoga Studio Web App",
    category: "Frontend",
    summary:
      "Interactive React frontend with difficulty filters, class schedule layouts, instructor profiles & simulated booking.",
    stack: ["React.js", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/Venky-github-95/Yoga-Website-Using-Template",
  },
];

export const EDUCATION: EducationRecord[] = [
  {
    degree: "M.Sc Computer Science",
    institution: "Thiagarajar College",
    location: "Madurai",
    period: "2023 – 2025",
    score: "83% Aggregate",
    highlight: "Executive Committee Member — Dept. of PG Computer Science",
  },
  {
    degree: "B.Sc Information Technology",
    institution: "The Madura College",
    location: "Madurai",
    period: "2020 – 2023",
    score: "85.3% Aggregate",
    highlight: "Rank Holder in Undergraduate Studies",
  },
  {
    degree: "Higher Secondary School",
    institution: "VHN Higher Secondary School",
    location: "Madurai",
    period: "2018 – 2019",
    score: "70.3% Aggregate",
  },
];

export const CERTIFICATIONS: CertificationRecord[] = [
  {
    title: "Claude Academy: AI Fluency – Framework and Foundations",
    issuer: "Claude Academy (Anthropic)",
    group: "AI & Engineering",
  },
  {
    title: "Claude Academy: Introduction to Claude Cowork",
    issuer: "Claude Academy (Anthropic)",
    group: "AI & Engineering",
  },
  {
    title: "Claude Academy: Claude 101",
    issuer: "Claude Academy (Anthropic)",
    group: "AI & Engineering",
  },
  {
    title: "CSS – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    group: "Core Technical",
  },
  {
    title: "Git – IIT Spoken Tutorial",
    issuer: "IIT Bombay Spoken Tutorial",
    group: "Core Technical",
  },
  {
    title: "MongoDB Certification",
    issuer: "Thiagarajar College, Madurai",
    year: "2024",
    group: "Core Technical",
  },
  {
    title: "Web Development Internship — Greenwill Techs",
    issuer: "Greenwill Techs, Madurai",
    year: "2025",
    group: "Internships & Workshops",
  },
  {
    title: "Web Development Internship — Maxelerator Foundation",
    issuer: "Maxelerator Foundation, Madurai",
    year: "2023",
    group: "Internships & Workshops",
  },
  {
    title: "Metaverse Workshop Training",
    issuer: "Thiagarajar College, Madurai",
    year: "2024",
    group: "Internships & Workshops",
  },
];

export const ACHIEVEMENTS = [
  "Rank Holder in Undergraduate Studies (B.Sc IT, 2020–2023)",
  "2nd Place — C Debugging Competition at The American College, Madurai (2024)",
  "YUKTHI Innovation Challenge Participant — Thiagarajar College, Madurai (2024)",
  "Executive Committee Member — Department of PG Computer Science (2023–2024)",
];
