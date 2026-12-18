export type SkillCategory =
  | "Frontend Engineering"
  | "Backend & Frameworks"
  | "Databases & Data"
  | "Real-Time, Tools & AI";

export interface SkillItem {
  name: string;
  logoKey: string;
  category: SkillCategory;
  note: string;
}

export interface ProfessionalContribution {
  id:
    | "trading-platforms"
    | "copy-trading"
    | "websocket-arch"
    | "telegram-mini-apps"
    | "backend-atomic";
  index: string;
  name: string;
  context: string;
  developed: string;
  individualContribution: string;
  features: string[];
  technologies: string[];
  technicalImplementation: string;
}

export interface PersonalProject {
  id: "image-healer" | "chatbot-ai" | "pentest-tools" | "telemedicine";
  index: string;
  name: string;
  repoName: string;
  purpose: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  technologies: string[];
  implementation: string;
  githubUrl: string;
  visualType: "image-studio" | "ai-chat" | "security-dashboard" | "healthcare-portal";
}

export interface OtherPersonalProject {
  id: string;
  name: string;
  category: string;
  summary: string;
  technologies: string[];
  githubUrl?: string;
}

export const DEVELOPER = {
  name: "Venkatesh M",
  initials: "VM",
  role: "Full Stack Web Developer",
  experienceYears: "1.5+ Years",
  company: "Pixel Web Solutions",
  employmentPeriod: "June 16, 2025 – November 30, 2026",
  location: "Madurai, Tamil Nadu, India",
  email: "venkateshmurugesan9503@gmail.com",
  phone: "+91 9360112564",
  github: "https://github.com/Venky-github-95",
  linkedin: "https://linkedin.com/in/venkatesh-m-vk090503",
  resumePath: "/Venkatesh_M_Web_Developer_Resume.pdf",
  profileImage: "/images/venky-profile.png",
  professionalSummary:
    "Web Developer with 1.5+ years of professional experience in developing and maintaining scalable web applications, real-time systems, and user-focused digital solutions. Experienced in delivering end-to-end development for complex FinTech and Cryptocurrency projects, collaborating with teams, and solving practical software challenges.",
  aboutHighlights: [
    "Full-stack web development across Next.js, React.js, PHP/Laravel, Node.js, and Express.js.",
    "Production FinTech & Cryptocurrency experience building trading platforms, copy trading engines, and WebSocket streams at Pixel Web Solutions.",
    "Database consistency, atomic financial transactions in MySQL, and document/search modeling in MongoDB.",
    "AI-assisted engineering practices—recognized as Q4 2025 OKR Winner for building a team-wide Custom GPT and Technical Mentor at BUILD WITH AI 2025.",
  ],
};

export const SKILLS: SkillItem[] = [
  // Frontend Engineering
  { name: "Next.js", logoKey: "nextjs", category: "Frontend Engineering", note: "App Router, SSR & static builds" },
  { name: "React.js", logoKey: "react", category: "Frontend Engineering", note: "Component systems & stateful UIs" },
  { name: "JavaScript", logoKey: "javascript", category: "Frontend Engineering", note: "ES6+ async & browser engines" },
  { name: "HTML", logoKey: "html5", category: "Frontend Engineering", note: "Semantic accessible markup" },
  { name: "CSS", logoKey: "css3", category: "Frontend Engineering", note: "Responsive layouts & motion" },
  { name: "Bootstrap", logoKey: "bootstrap", category: "Frontend Engineering", note: "Responsive component grids" },
  // Backend & Frameworks
  { name: "PHP", logoKey: "php", category: "Backend & Frameworks", note: "Server-side web & FinTech logic" },
  { name: "Laravel", logoKey: "laravel", category: "Backend & Frameworks", note: "APIs, queue workers & transactions" },
  { name: "Node.js", logoKey: "nodejs", category: "Backend & Frameworks", note: "Event-driven server services" },
  { name: "Express.js", logoKey: "express", category: "Backend & Frameworks", note: "REST routes & proxy middleware" },
  { name: "Python", logoKey: "python", category: "Backend & Frameworks", note: "Automation & verification services" },
  // Databases & Data
  { name: "MySQL", logoKey: "mysql", category: "Databases & Data", note: "Multi-DB & atomic transactions" },
  { name: "MongoDB", logoKey: "mongodb", category: "Databases & Data", note: "NoSQL schemas & Atlas search" },
  // Real-Time, Tools & AI
  { name: "WebSockets", logoKey: "websockets", category: "Real-Time, Tools & AI", note: "Pub/Sub, heartbeats & live streams" },
  { name: "REST APIs", logoKey: "rest", category: "Real-Time, Tools & AI", note: "Secure endpoint integration" },
  { name: "Git", logoKey: "git", category: "Real-Time, Tools & AI", note: "GitHub & GitLab workflows" },
  { name: "Linux", logoKey: "linux", category: "Real-Time, Tools & AI", note: "Server & CLI workflows" },
  { name: "AI-Assisted Dev", logoKey: "ai", category: "Real-Time, Tools & AI", note: "Custom GPT & Claude workflows" },
];

export const PROFESSIONAL_CONTRIBUTIONS: ProfessionalContribution[] = [
  {
    id: "trading-platforms",
    index: "01",
    name: "Trading Platforms & FinTech Development (firefox.vip)",
    context: "Pixel Web Solutions · Cryptocurrency Exchange & Payment Gateway",
    developed:
      "Responsive full-stack modules for cryptocurrency trading platforms including Spot and Futures workflows, live market charts, and order book views.",
    individualContribution:
      "Built responsive trading interfaces, real-time order books, interactive market charts, and order execution workflows across Spot and Futures markets, alongside personal and business modules tied to the firefox.vip ecosystem.",
    features: [
      "Real-time bid/ask order books & interactive market chart views",
      "Spot & Futures order execution tickets",
      "Unified balances, deposits, withdrawals & internal transfers (firefox.vip)",
      "Personal & Business account flows with KYC/AML/KYT readiness",
    ],
    technologies: ["React.js", "Next.js", "JavaScript", "PHP", "Laravel", "WebSockets"],
    technicalImplementation:
      "Paired modular React/Next.js trading interfaces with Laravel backend endpoints and live WebSocket market streams.",
  },
  {
    id: "copy-trading",
    index: "02",
    name: "Automated Copy Trading Engine",
    context: "Pixel Web Solutions · Social & Automated Trading Systems",
    developed:
      "An automated copy trading system enabling real-time trade replication between Lead Traders and Followers.",
    individualContribution:
      "Engineered the real-time trade replication logic, follower margin calculations, and automated profit-sharing commission settlement flows.",
    features: [
      "Real-time trade replication from Lead Traders to Followers",
      "Dynamic follower margin and position sizing calculations",
      "Automated profit-sharing commission settlement",
      "Portfolio allocation and mirrored trade tracking",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "WebSockets", "REST APIs"],
    technicalImplementation:
      "Executed synchronized lead-to-follower replication using Laravel backend queue workers and atomic MySQL financial updates.",
  },
  {
    id: "websocket-arch",
    index: "03",
    name: "Real-Time WebSocket & Pub/Sub Architecture",
    context: "Pixel Web Solutions · Low-Latency Market Data Synchronization",
    developed:
      "Live data streaming layer powering cryptocurrency ticker updates and order matching notifications.",
    individualContribution:
      "Integrated WebSockets and Pub/Sub streaming for live price updates, order matching events, and low-latency data synchronization with heartbeat monitoring and automatic reconnection.",
    features: [
      "Pub/Sub event broadcasting for live ticker & order matching feeds",
      "Heartbeat-based connection health monitoring",
      "Resilient automatic reconnection handling on network drops",
      "Low-latency UI synchronization without polling overhead",
    ],
    technologies: ["WebSockets", "JavaScript", "React.js", "Next.js", "Pub/Sub"],
    technicalImplementation:
      "Structured client socket listeners with ping/pong heartbeats and exponential backoff reconnects synchronized to backend Pub/Sub channels.",
  },
  {
    id: "telegram-mini-apps",
    index: "04",
    name: "Telegram Mini Apps (TMA)",
    context: "Pixel Web Solutions · Mobile-First Crypto Access Inside Telegram",
    developed:
      "Mobile-first web applications running natively inside Telegram for quick market tracking and account actions.",
    individualContribution:
      "Built responsive Telegram Mini App UIs featuring touch-friendly controls, optimized bottom drawers, and secure Telegram session authentication.",
    features: [
      "Mobile-first viewport layouts tuned for Telegram WebView",
      "Touch-friendly interactions & optimized action drawers",
      "Secure Telegram initData session authentication",
      "Seamless connection to platform balances and alerts",
    ],
    technologies: ["React.js", "JavaScript", "CSS", "REST APIs", "Telegram WebApp"],
    technicalImplementation:
      "Implemented responsive drawer-driven mobile components authenticated via verified Telegram session tokens against backend APIs.",
  },
  {
    id: "backend-atomic",
    index: "05",
    name: "Backend APIs, Queue Workers & Atomic Transactions",
    context: "Pixel Web Solutions · Financial Integrity & Multi-DB Infrastructure",
    developed:
      "High-integrity server-side API layer, background queue processing, and multi-database transaction management.",
    individualContribution:
      "Developed secure RESTful APIs and background queue workers using PHP and Laravel, managed multiple database connections, and implemented atomic transactions to maintain financial data consistency and prevent race conditions.",
    features: [
      "Secure RESTful API endpoints for trading, wallets & admin dashboards",
      "Background queue workers for async trade & settlement processing",
      "Multi-database connection routing",
      "Atomic DB transactions preventing balance race conditions",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "Linux"],
    technicalImplementation:
      "Used database transaction locks and isolated Laravel job queues so concurrent wallet mutations remain strictly consistent.",
  },
];

export const FIREFOX_VIP_HIGHLIGHT = {
  title: "firefox.vip",
  subtitle: "Cryptocurrency Exchange & Unified Payment Gateway Ecosystem",
  company: "Pixel Web Solutions",
  referenceUrl: "https://firefox.vip",
  overview:
    "Showcased FinTech & Cryptocurrency platform combining Personal and Business wallet accounts, spot market trading, LHU ecosystem utility integration, Telegram connectivity, and compliance-ready transaction flows.",
  modules: [
    "Unified Dashboard: Balances, Deposits, Withdrawals & Internal Transfers",
    "Personal & Business Accounts: Wallet transfers & Merchant Payment Gateways",
    "Spot Trading & Live Order Books powered by WebSocket price feeds",
    "LHU Ecosystem Token, KYC/AML/KYT Compliance & Telegram Tracking",
  ],
};

export const PRIOR_INTERNSHIPS = [
  {
    company: "Greenwill Techs",
    role: "Web Development Intern",
    period: "2025",
    summary: "Assisted with technical SEO automation, REST API integration, and Facebook lead management workflows.",
  },
  {
    company: "Maxelerator Foundation",
    role: "Backend Development Intern",
    period: "2023",
    summary: "Built server-side PHP modules and MySQL integrations using CodeIgniter.",
  },
  {
    company: "Astro Web Solution",
    role: "Frontend Web Development Intern",
    period: "2021",
    summary: "Completed foundational frontend web development using HTML, CSS, JavaScript, and Bootstrap.",
  },
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: "image-healer",
    index: "01",
    name: "Image Healer",
    repoName: "Image-Healer-Img-Editing-Tools-",
    purpose: "All-in-one browser-based image processing and PDF conversion web utility.",
    problem:
      "Users routinely switch across separate tools just to crop, resize, compress, apply filters, and merge images into PDFs.",
    solution:
      "Built a unified PHP & MySQL web studio organizing five dedicated editing modules behind authenticated sessions.",
    role: "Solo Full-Stack Developer",
    features: [
      "Image Cropper (`Img_cropper`) with aspect-ratio presets",
      "Height/Width Changer & Compressor (`HW_changer`)",
      "Visual Image Filters (`Img_editor` — brightness, contrast, blur)",
      "Single & multi-image to PDF converter (`Img_to_pdf`) + PHP/MySQL login",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    implementation:
      "Structured as modular PHP & JS tools under `Image_Healer/` connected to `img_healer_db.sql` for session-authenticated workflows.",
    githubUrl: "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    visualType: "image-studio",
  },
  {
    id: "chatbot-ai",
    index: "02",
    name: "ChatBot Using React",
    repoName: "ChatBot-Using-React",
    purpose: "Full-stack AI chat assistant pairing a React frontend with an Express.js Gemini API server.",
    problem:
      "Direct client-side calls to generative AI APIs leak secret keys and lack structured request handling.",
    solution:
      "Created a React `Chatbot` UI talking via Axios to a secure Express `POST /chat` backend powered by `@google/generative-ai` (`gemini-1.5-flash`).",
    role: "Full-Stack Developer",
    features: [
      "Interactive React message thread with user/bot turns & typing state",
      "Express.js `POST /chat` proxy integrating Google Gemini 1.5 Flash",
      "Environment-isolated `GOOGLE_API_KEY` via `dotenv` and CORS",
      "Resilient error handling for offline or rate-limited responses",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "JavaScript", "Gemini AI"],
    implementation:
      "Frontend posts user input to `http://localhost:5001/chat`; Express executes `model.generateContent(message)` and returns `{ reply }` JSON.",
    githubUrl: "https://github.com/Venky-github-95/ChatBot-Using-React",
    visualType: "ai-chat",
  },
  {
    id: "pentest-tools",
    index: "03",
    name: "Penetration Testing Tools Comparison",
    repoName: "Penetration-Testing-Tools-Using-MERN-STACK",
    purpose: "Security scanner evaluation platform benchmarking OWASP ZAP, VirusTotal, and URLScan.io.",
    problem:
      "Comparing vulnerability detection accuracy, scan speed, and severity coverage across multiple security tools is tedious manually.",
    solution:
      "Engineered a TypeScript + MERN dashboard integrating OWASP ZAP, VirusTotal, and URLScan.io APIs with comparison charts and PDF/CSV exports.",
    role: "Full-Stack Developer",
    features: [
      "Unified scanner triggers for OWASP ZAP, VirusTotal & URLScan.io",
      "Side-by-side `ToolComparison` severity analytics (High / Medium / Low)",
      "JWT & bcrypt authenticated scan history saved in MongoDB",
      "Exportable audit reports in PDF & CSV formats",
    ],
    technologies: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    implementation:
      "Express route modules (`owaspRoutes`, `virustotalRoutes`, `urlscanRoutes`, `vulnerabilityRoutes`) store normalized scan telemetry in MongoDB.",
    githubUrl: "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
    visualType: "security-dashboard",
  },
  {
    id: "telemedicine",
    index: "04",
    name: "Telemedicine Platform",
    repoName: "TeleMedicine-Using-MERN",
    purpose: "Digital healthcare portal connecting Patients, Doctors, and Administrators.",
    problem:
      "Remote clinics need one cohesive platform for appointment booking, medical histories, prescriptions, and patient–doctor messaging.",
    solution:
      "Built a multi-role MERN portal with dedicated dashboards (`AdminDashboard`, `UserDashboard`, `DoctorPrescriptionForm`, `MedicalRecordsPage`, `DoctorMessagePage`).",
    role: "Full-Stack MERN Developer",
    features: [
      "Role-based Patient, Doctor & Admin dashboards",
      "Appointment scheduling and status management",
      "Digital prescriptions & persistent patient medical records",
      "Integrated patient–doctor chat facility (`Messaging.js`)",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    implementation:
      "7 modular Express API route files (`auth`, `appointments`, `doctors`, `patients`, `medicalRecords`, `prescriptions`, `message`) backed by MongoDB.",
    githubUrl: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
    visualType: "healthcare-portal",
  },
];

export const OTHER_PERSONAL_PROJECTS: OtherPersonalProject[] = [
  {
    id: "guardianx",
    name: "Unified MFA System (GuardianX)",
    category: "Authentication & Security",
    summary:
      "Multi-factor authentication web system built for financial and sensitive transaction apps using React, Node.js, MongoDB, and Python.",
    technologies: ["React.js", "Node.js", "MongoDB", "Python"],
  },
  {
    id: "car-seo",
    name: "Car SEO Website",
    category: "Search & Full-Stack MERN",
    summary:
      "Vehicle discovery site implementing MongoDB Atlas `$search`, `compromise` NLP filtering, attribute filters, and Multer uploads.",
    technologies: ["React.js", "Express.js", "MongoDB", "Bootstrap"],
    githubUrl: "https://github.com/Venky-github-95/Car-SEO-Website",
  },
  {
    id: "yoga-app",
    name: "Yoga Studio Web App",
    category: "Frontend Showcase",
    summary:
      "Multi-page React studio application with class difficulty filters, schedules, instructor profiles, and interactive booking state.",
    technologies: ["React.js", "JavaScript", "CSS", "HTML"],
    githubUrl: "https://github.com/Venky-github-95/Yoga-Website-Using-Template",
  },
];

export const EDUCATION = [
  {
    degree: "M.Sc., Computer Science",
    institution: "Thiagarajar College, Madurai",
    period: "2023 – 2025",
    score: "83%",
    highlight: "Executive Committee Member — Dept. of PG Computer Science",
  },
  {
    degree: "B.Sc., Information Technology",
    institution: "The Madura College, Madurai",
    period: "2020 – 2023",
    score: "85.3%",
    highlight: "Rank Holder in Undergraduate Studies",
  },
  {
    degree: "Higher Secondary School",
    institution: "VHN Higher Secondary School, Madurai",
    period: "2018 – 2019",
    score: "70.3%",
  },
];

export const CERTIFICATIONS_AND_ACHIEVEMENTS = [
  {
    badge: "OKR Winner – Q4 2025",
    title: "Custom GPT for Engineering Standards & Security",
    issuer: "Pixel Web Solutions",
    detail:
      "Built a Custom GPT to enhance code quality, standards, reusability, and security across the development team.",
    kind: "Achievement" as const,
  },
  {
    badge: "Technical Mentor – 2025",
    title: "BUILD WITH AI 2025 — GDG Madurai",
    issuer: "GDG Madurai · Code for Communities 2.0 (Keeladi Edition)",
    detail:
      "Mentored participants in AI-driven development and practical software problem-solving.",
    kind: "Achievement" as const,
  },
  {
    badge: "Claude Academy",
    title: "AI Fluency – Framework & Foundations | Claude Cowork | Claude 101",
    issuer: "Anthropic Claude Academy",
    detail:
      "Completed three certifications covering AI fluency foundations, collaborative AI workflows, and practical engineering.",
    kind: "Certification" as const,
  },
  {
    badge: "IIT Spoken Tutorial",
    title: "CSS & Git Technical Certifications",
    issuer: "IIT Bombay Spoken Tutorial",
    detail:
      "Verified foundational proficiency in modern CSS styling and Git version control workflows.",
    kind: "Certification" as const,
  },
  {
    badge: "MongoDB & Academic",
    title: "MongoDB Certification & Undergraduate Rank Holder",
    issuer: "Thiagarajar College & The Madura College",
    detail:
      "MongoDB Certification (2024), 2nd Place C Debugging Competition (2024), and YUKTHI Innovation Challenge.",
    kind: "Certification" as const,
  },
];
