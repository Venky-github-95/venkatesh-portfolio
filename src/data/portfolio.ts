export type SkillCategory =
  | "Frontend Engineering"
  | "Backend & Frameworks"
  | "Databases & Data"
  | "Real-Time, Tools & AI";

export interface SkillItem {
  id: string;
  name: string;
  logoKey: string;
  category: SkillCategory;
  note: string;
  snippet: string;
  connectsTo: string[];
  usedIn: string[];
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
  role: "Full-Stack Web Developer",
  experienceYears: "~1.5 Years (1 Year 5 Months)",
  company: "Pixel Web Solutions",
  joiningDate: "June 16, 2025",
  lastWorkingDay: "November 30, 2026",
  employmentPeriod: "June 16, 2025 – November 30, 2026",
  employmentStatus: "Previously Worked (No Longer Employed There)",
  location: "Madurai, Tamil Nadu, India",
  email: "venkateshmurugesan9503@gmail.com",
  phone: "+91 9360112564",
  github: "https://github.com/Venky-github-95",
  linkedin: "https://linkedin.com/in/venkatesh-m-vk090503",
  resumePath: "/Venkatesh_M_Web_Developer_Resume.pdf",
  profileImage: "/images/venky-profile.png",
  professionalSummary:
    "Full-Stack Web Developer with ~1.5 years of experience engineering FinTech trading interfaces, real-time WebSocket architectures, Telegram Mini Apps, and MERN/Laravel software products.",
  aboutHighlights: [
    "Full-stack engineering across Next.js, React.js, PHP/Laravel, Node.js, and Express.js.",
    "Previously at Pixel Web Solutions (Jun 16, 2025 – Nov 30, 2026) building cryptocurrency trading modules, automated copy trading workflows, and WebSocket streams.",
    "Financial transaction consistency with atomic MySQL operations, multi-DB routing, and MongoDB document models.",
    "Recognized as Q4 2025 OKR Winner for building an internal Custom GPT and Technical Mentor at GDG Madurai BUILD WITH AI 2025.",
  ],
};

export const SKILLS: SkillItem[] = [
  // Frontend Engineering
  {
    id: "nextjs",
    name: "Next.js",
    logoKey: "nextjs",
    category: "Frontend Engineering",
    note: "App Router, static export & modular UIs",
    snippet: "export const metadata = { title: 'Crypto Trading Platform' };",
    connectsTo: ["react", "js", "rest", "ws"],
    usedIn: ["FinTech Trading UI", "Portfolio Architecture"],
  },
  {
    id: "react",
    name: "React.js",
    logoKey: "react",
    category: "Frontend Engineering",
    note: "Stateful interfaces, hooks & component architecture",
    snippet: "const [orderBook, setOrderBook] = useState(INITIAL_DEPTH);",
    connectsTo: ["nextjs", "js", "rest", "ws", "express"],
    usedIn: ["Trading Dashboards", "Telegram Mini Apps", "Penetration Testing Tools", "Telemedicine", "ChatBot"],
  },
  {
    id: "js",
    name: "JavaScript",
    logoKey: "javascript",
    category: "Frontend Engineering",
    note: "ES6+ async streams, DOM & event-driven code",
    snippet: "const spread = Math.abs(lowestAsk - highestBid).toFixed(2);",
    connectsTo: ["react", "nextjs", "nodejs", "ws", "rest"],
    usedIn: ["Pixel Web Solutions", "Image Healer", "ChatBot", "Telemedicine"],
  },
  {
    id: "html",
    name: "HTML",
    logoKey: "html5",
    category: "Frontend Engineering",
    note: "Semantic accessible document structure",
    snippet: "<section aria-label='Spot & P2P Trading Interface'>",
    connectsTo: ["css", "bootstrap", "js"],
    usedIn: ["Image Healer", "Yoga Studio Web App"],
  },
  {
    id: "css",
    name: "CSS",
    logoKey: "css3",
    category: "Frontend Engineering",
    note: "Responsive viewports, animations & WebView layouts",
    snippet: "@media (max-width: 480px) { .tma-drawer { padding-bottom: env(safe-area-inset-bottom); } }",
    connectsTo: ["html", "bootstrap", "react"],
    usedIn: ["Telegram Mini Apps", "Image Healer", "Telemedicine"],
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    logoKey: "bootstrap",
    category: "Frontend Engineering",
    note: "Responsive grid systems & rapid admin screens",
    snippet: "<div className='row g-3 align-items-center'>",
    connectsTo: ["html", "css", "js"],
    usedIn: ["Car SEO Website", "Astro Web Solution"],
  },
  // Backend & Frameworks
  {
    id: "php",
    name: "PHP",
    logoKey: "php",
    category: "Backend & Frameworks",
    note: "Server-side web logic & session modules",
    snippet: "$stmt = $pdo->prepare('SELECT id, role FROM users WHERE email = ?');",
    connectsTo: ["laravel", "mysql", "rest"],
    usedIn: ["Pixel Web Solutions", "Image Healer", "Maxelerator Foundation"],
  },
  {
    id: "laravel",
    name: "Laravel",
    logoKey: "laravel",
    category: "Backend & Frameworks",
    note: "REST APIs, queue workers & atomic transactions",
    snippet: "DB::transaction(fn () => Wallet::lockForUpdate()->decrement('balance', $amt));",
    connectsTo: ["php", "mysql", "rest", "ws"],
    usedIn: ["Exchange Backend", "Copy Trading Engine", "Atomic DB APIs"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    logoKey: "nodejs",
    category: "Backend & Frameworks",
    note: "Event-driven APIs & scanner orchestrators",
    snippet: "app.listen(5001, () => console.log('API Server Ready'));",
    connectsTo: ["express", "rest", "mongodb", "js"],
    usedIn: ["Penetration Testing Tools", "Telemedicine", "ChatBot", "Car SEO"],
  },
  {
    id: "express",
    name: "Express.js",
    logoKey: "express",
    category: "Backend & Frameworks",
    note: "REST routes, JWT auth & AI proxy middleware",
    snippet: "router.post('/chat', async (req, res) => res.json({ reply }));",
    connectsTo: ["nodejs", "rest", "mongodb", "react"],
    usedIn: ["ChatBot Using React", "Penetration Testing Tools", "Telemedicine"],
  },
  {
    id: "python",
    name: "Python",
    logoKey: "python",
    category: "Backend & Frameworks",
    note: "Automation scripts & verification modules",
    snippet: "def verify_factor(token: str, secret: str) -> bool:",
    connectsTo: ["rest", "mongodb"],
    usedIn: ["Unified MFA System (GuardianX)"],
  },
  // Databases & Data
  {
    id: "mysql",
    name: "MySQL",
    logoKey: "mysql",
    category: "Databases & Data",
    note: "Multi-DB routing & atomic transaction locks",
    snippet: "START TRANSACTION; UPDATE ledgers SET settled = 1 WHERE tx_id = ?; COMMIT;",
    connectsTo: ["laravel", "php"],
    usedIn: ["Pixel Web Solutions", "Copy Trading Engine", "Image Healer"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    logoKey: "mongodb",
    category: "Databases & Data",
    note: "NoSQL schemas & Atlas search aggregations",
    snippet: "await ScanReport.find({ target }).sort({ createdAt: -1 });",
    connectsTo: ["nodejs", "express", "python"],
    usedIn: ["Penetration Testing Tools", "Telemedicine", "Car SEO Website"],
  },
  // Real-Time, Tools & AI
  {
    id: "ws",
    name: "WebSockets",
    logoKey: "websockets",
    category: "Real-Time, Tools & AI",
    note: "Pub/Sub channels, heartbeats & live market ticks",
    snippet: "socket.on('orderbook.update', (depth) => syncMarketState(depth));",
    connectsTo: ["react", "nextjs", "laravel", "js"],
    usedIn: ["Exchange Order Books", "Ticker Feeds", "Copy Trading Engine"],
  },
  {
    id: "rest",
    name: "REST APIs",
    logoKey: "rest",
    category: "Real-Time, Tools & AI",
    note: "Secure typed endpoint design & error handling",
    snippet: "const { data } = await apiClient.post('/v1/orders', orderPayload);",
    connectsTo: ["react", "nextjs", "laravel", "express", "nodejs", "php"],
    usedIn: ["Pixel Web Solutions", "Telemedicine", "ChatBot", "Pentest Tools"],
  },
  {
    id: "git",
    name: "Git",
    logoKey: "git",
    category: "Real-Time, Tools & AI",
    note: "GitHub & GitLab branching workflows",
    snippet: "git checkout -b feat/tma-responsive-layout",
    connectsTo: ["linux", "nextjs", "laravel"],
    usedIn: ["GitHub", "GitLab", "Pixel Web Solutions"],
  },
  {
    id: "linux",
    name: "Linux",
    logoKey: "linux",
    category: "Real-Time, Tools & AI",
    note: "Process management, queue supervision & CLI",
    snippet: "php artisan queue:work --tries=3 --sleep=1",
    connectsTo: ["git", "laravel", "nodejs"],
    usedIn: ["Backend Deployments", "Queue Workers"],
  },
  {
    id: "ai",
    name: "AI-Assisted Dev",
    logoKey: "ai",
    category: "Real-Time, Tools & AI",
    note: "Custom GPT workflows & engineering standards",
    snippet: "// Custom GPT security & code review assistant",
    connectsTo: ["js", "react", "laravel"],
    usedIn: ["OKR Winner Q4 2025 Custom GPT", "BUILD WITH AI 2025"],
  },
];

export const PROFESSIONAL_CONTRIBUTIONS: ProfessionalContribution[] = [
  {
    id: "trading-platforms",
    index: "01",
    name: "Cryptocurrency Trading Platforms (Spot, Futures & P2P)",
    context: "Pixel Web Solutions (Previous) · Exchange & Portfolio Interfaces",
    developed:
      "Full-stack web application modules covering Spot, Futures, and P2P trading workflows, candlestick chart integration, order book views, and portfolio summaries.",
    individualContribution:
      "Engineered responsive trading desks, live bid/ask order book visualizations, market pair switchers, buy/sell execution workflows, and admin/portfolio dashboards.",
    features: [
      "Real-time bid/ask order books & candlestick chart views",
      "Spot, Futures & P2P buy/sell workflow interfaces",
      "Recent transactions, trade history & portfolio tracking",
      "Admin dashboards with REST API & role-based controls",
    ],
    technologies: ["React.js", "Next.js", "JavaScript", "PHP", "Laravel", "WebSockets"],
    technicalImplementation:
      "Paired modular React/Next.js components with Laravel REST endpoints and WebSocket market update streams.",
  },
  {
    id: "copy-trading",
    index: "02",
    name: "Automated Copy Trading Engine",
    context: "Pixel Web Solutions (Previous) · Social & Automated Trading Systems",
    developed:
      "Automated trade replication workflows synchronizing Lead Trader activity with subscribed Follower portfolios.",
    individualContribution:
      "Built trade mirroring logic, follower margin and sizing calculations, and automated profit-sharing commission accounting.",
    features: [
      "Lead Trader to Follower synchronized trade execution",
      "Follower margin and position allocation calculations",
      "Profit-sharing settlement and audit logs",
      "Portfolio mirror tracking dashboards",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "WebSockets", "REST APIs"],
    technicalImplementation:
      "Executed asynchronous replication via Laravel backend queue workers with atomic MySQL ledger updates.",
  },
  {
    id: "websocket-arch",
    index: "03",
    name: "Real-Time WebSocket & Pub/Sub Streaming",
    context: "Pixel Web Solutions (Previous) · Low-Latency Data Synchronization",
    developed:
      "Persistent bidirectional streaming layer powering market ticker updates and order-matching status events.",
    individualContribution:
      "Implemented WebSocket and Pub/Sub channel subscriptions with heartbeat health checks and automatic reconnect backoff.",
    features: [
      "Pub/Sub broadcasts for price ticks & order matching feeds",
      "Heartbeat connection health monitoring",
      "Automatic exponential-backoff reconnection handling",
      "Smooth UI updates without polling overhead",
    ],
    technologies: ["WebSockets", "JavaScript", "React.js", "Next.js", "Pub/Sub"],
    technicalImplementation:
      "Managed socket lifecycle hooks with ping/pong heartbeats synchronized cleanly with UI market stores.",
  },
  {
    id: "telegram-mini-apps",
    index: "04",
    name: "Telegram Mini Apps (Web-to-Telegram Adaptation)",
    context: "Pixel Web Solutions (Previous) · Mobile-First WebView Engineering",
    developed:
      "Mobile-first Telegram Mini App adaptations bringing core web exchange, market listing, P2P, and wallet screens directly inside Telegram.",
    individualContribution:
      "Adapted desktop/mobile web layouts into Telegram WebView using responsive components, touch bottom drawers, Telegram WebApp integration, and session auth verification.",
    features: [
      "Consistent transition from Desktop Web → Mobile Web → Telegram Mini App",
      "Telegram WebApp header, viewport sizing & touch drawer navigation",
      "Verified Telegram initData authentication & REST API calls",
      "Reusable UI components shared across web and Mini App builds",
    ],
    technologies: ["React.js", "JavaScript", "CSS", "REST APIs", "Telegram WebApp"],
    technicalImplementation:
      "Adapted responsive React components for Telegram WebView constraints with verified session payloads and backend API sync.",
  },
  {
    id: "backend-atomic",
    index: "05",
    name: "Backend REST APIs, Queues & Atomic Transactions",
    context: "Pixel Web Solutions (Previous) · Financial Data Integrity",
    developed:
      "High-integrity Laravel RESTful APIs, background job queues, and multi-database transaction safeguards.",
    individualContribution:
      "Developed backend endpoints, async queue workers, multi-database routing, and atomic transaction locks to keep wallet balances consistent and prevent race conditions.",
    features: [
      "RESTful APIs for orders, wallets, P2P & admin oversight",
      "Background queue workers for async trade processing",
      "Multi-database connection configuration",
      "Atomic MySQL transaction locks preventing balance race conditions",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "Linux"],
    technicalImplementation:
      "Used database row locking inside DB::transaction blocks and isolated queue workers for concurrent operations.",
  },
];

export const CRYPTO_DEMO_CONCEPT = {
  brandName: "Crypto Trading Platform",
  tagline: "Cryptocurrency Exchange & Multi-Surface Trading Concept",
  disclaimer:
    "Illustrative demo showcase representing verified cryptocurrency trading interfaces across Desktop Web, Mobile Web, and Telegram Mini Apps (Demo data only — no live exchange connection).",
  pairs: [
    {
      symbol: "BTC / USDT",
      name: "Bitcoin",
      price: "94,280.50",
      delta: "+2.84%",
      high: "95,120.00",
      low: "91,440.00",
      vol: "1.42B",
      candles: [
        { o: 68, c: 62, h: 72, l: 58 },
        { o: 62, c: 55, h: 66, l: 51 },
        { o: 55, c: 60, h: 64, l: 52 },
        { o: 60, c: 48, h: 62, l: 44 },
        { o: 48, c: 42, h: 52, l: 38 },
        { o: 42, c: 47, h: 50, l: 39 },
        { o: 47, c: 34, h: 49, l: 31 },
        { o: 34, c: 28, h: 38, l: 24 },
        { o: 28, c: 32, h: 36, l: 25 },
        { o: 32, c: 22, h: 35, l: 19 },
      ],
    },
    {
      symbol: "ETH / USDT",
      name: "Ethereum",
      price: "3,418.90",
      delta: "+1.92%",
      high: "3,485.00",
      low: "3,310.20",
      vol: "640M",
      candles: [
        { o: 74, c: 68, h: 78, l: 64 },
        { o: 68, c: 71, h: 75, l: 65 },
        { o: 71, c: 60, h: 73, l: 56 },
        { o: 60, c: 52, h: 64, l: 49 },
        { o: 52, c: 56, h: 60, l: 50 },
        { o: 56, c: 44, h: 58, l: 41 },
        { o: 44, c: 38, h: 47, l: 35 },
        { o: 38, c: 42, h: 45, l: 34 },
        { o: 42, c: 30, h: 44, l: 28 },
        { o: 30, c: 25, h: 33, l: 22 },
      ],
    },
    {
      symbol: "SOL / USDT",
      name: "Solana",
      price: "214.40",
      delta: "+4.65%",
      high: "219.80",
      low: "202.15",
      vol: "418M",
      candles: [
        { o: 82, c: 75, h: 86, l: 72 },
        { o: 75, c: 64, h: 78, l: 61 },
        { o: 64, c: 68, h: 72, l: 60 },
        { o: 68, c: 54, h: 70, l: 51 },
        { o: 54, c: 45, h: 57, l: 42 },
        { o: 45, c: 49, h: 53, l: 43 },
        { o: 49, c: 36, h: 51, l: 33 },
        { o: 36, c: 30, h: 39, l: 27 },
        { o: 30, c: 24, h: 34, l: 21 },
        { o: 24, c: 18, h: 27, l: 16 },
      ],
    },
  ],
  architecturePoints: [
    {
      title: "Spot, Futures & P2P Trading Workflows",
      detail:
        "Modular market pair selectors, limit/market order tickets, bid/ask order book ladders, P2P escrow offer listings, and portfolio balance tracking.",
    },
    {
      title: "Real-Time WebSockets & Pub/Sub",
      detail:
        "Live UI state synchronization driven by WebSocket ticker streams, heartbeat monitoring, and resilient auto-reconnect handlers.",
    },
    {
      title: "Atomic Backend & Ledger Consistency",
      detail:
        "Laravel REST endpoints paired with MySQL row-locking transactions and background queue workers to prevent balance race conditions.",
    },
    {
      title: "Admin & Risk Oversight Panels",
      detail:
        "Role-gated admin dashboards for order monitoring, wallet transaction audits, copy-trading configuration, and KYC/AML workflow hooks.",
    },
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
      "Image Cropper (Img_cropper) with aspect-ratio presets",
      "Height/Width Changer & Compressor (HW_changer)",
      "Visual Image Filters (Img_editor — brightness, contrast, blur)",
      "Single & multi-image to PDF converter (Img_to_pdf) + PHP/MySQL login",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    implementation:
      "Structured as modular PHP & JS tools under Image_Healer/ connected to img_healer_db.sql for session-authenticated workflows.",
    githubUrl: "https://github.com/Venky-github-95/Image-Healer-Img-Editing-Tools-",
    visualType: "image-studio",
  },
  {
    id: "pentest-tools",
    index: "02",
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
      "Side-by-side ToolComparison severity analytics (High / Medium / Low)",
      "JWT & bcrypt authenticated scan history saved in MongoDB",
      "Exportable audit reports in PDF & CSV formats",
    ],
    technologies: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    implementation:
      "Express route modules (owaspRoutes, virustotalRoutes, urlscanRoutes, vulnerabilityRoutes) store normalized scan telemetry in MongoDB.",
    githubUrl: "https://github.com/Venky-github-95/Penetration-Testing-Tools-Using-MERN-STACK",
    visualType: "security-dashboard",
  },
  {
    id: "telemedicine",
    index: "03",
    name: "Telemedicine Platform",
    repoName: "TeleMedicine-Using-MERN",
    purpose: "Digital healthcare portal connecting Patients, Doctors, and Administrators.",
    problem:
      "Remote clinics need one cohesive platform for appointment booking, medical histories, prescriptions, and patient–doctor messaging.",
    solution:
      "Built a multi-role MERN portal with dedicated dashboards (AdminDashboard, UserDashboard, DoctorPrescriptionForm, MedicalRecordsPage, DoctorMessagePage).",
    role: "Full-Stack MERN Developer",
    features: [
      "Role-based Patient, Doctor & Admin dashboards",
      "Appointment scheduling and status management",
      "Digital prescriptions & persistent patient medical records",
      "Integrated patient–doctor chat facility (Messaging.js)",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    implementation:
      "7 modular Express API route files (auth, appointments, doctors, patients, medicalRecords, prescriptions, message) backed by MongoDB.",
    githubUrl: "https://github.com/Venky-github-95/TeleMedicine-Using-MERN",
    visualType: "healthcare-portal",
  },
  {
    id: "chatbot-ai",
    index: "04",
    name: "ChatBot Using React",
    repoName: "ChatBot-Using-React",
    purpose: "Full-stack AI chat assistant pairing a React frontend with an Express.js Gemini API server.",
    problem:
      "Direct client-side calls to generative AI APIs leak secret keys and lack structured request handling.",
    solution:
      "Created a React Chatbot UI talking via Axios to a secure Express POST /chat backend powered by @google/generative-ai (gemini-1.5-flash).",
    role: "Full-Stack Developer",
    features: [
      "Interactive React message thread with user/bot turns & typing state",
      "Express.js POST /chat proxy integrating Google Gemini 1.5 Flash",
      "Environment-isolated GOOGLE_API_KEY via dotenv and CORS",
      "Resilient error handling for offline or rate-limited responses",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "JavaScript", "Gemini AI"],
    implementation:
      "Frontend posts user input to http://localhost:5001/chat; Express executes model.generateContent(message) and returns { reply } JSON.",
    githubUrl: "https://github.com/Venky-github-95/ChatBot-Using-React",
    visualType: "ai-chat",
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
      "Vehicle discovery site implementing MongoDB Atlas $search, compromise NLP filtering, attribute filters, and Multer uploads.",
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
    issuer: "Pixel Web Solutions (Previous Employment)",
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
