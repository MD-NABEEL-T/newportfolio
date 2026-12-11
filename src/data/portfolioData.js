export const PROFILE = {
  name: "Mohammed Nabeel T",
  shortName: "Nabeel",
  role: "Full-Stack Developer",
  pitch:
    "Final-year CSE student (8.5 CGPA) building MERN web apps, real-time collaborative tools, and transactional backends.",
  location: "Melvisharam, Ranipet District, Tamil Nadu",
  statusText: "Open to work: Bangalore / Chennai / India & International",
  email: "tmdnabeel4656.tmn@gmail.com",
  phone: "9994023366",
  phoneDisplay: "+91 99940 23366",
  resumeUrl: "/Mohammed-Nabeel-T-Resume.pdf",
  socials: {
    github: "https://github.com/MD-NABEEL-T",
    linkedin: "https://linkedin.com/in/mohammed-nabeel-t/",
    leetcode: "https://leetcode.com/u/mdnabeelt/",
  },
};

export const ABOUT = {
  headlineLead: "Built to",
  headlineTrail: "Ship.",
  caption:
    "I'm Nabeel — a final-year B.E. CSE student (2023–2027, CGPA 8.5) at CAHCET in Tamil Nadu. I build full-stack web applications with React, Node.js, Express, and MongoDB, integrate payment and auth workflows, and deploy services on Vercel, Render, and AWS EC2. Looking for backend or full-stack roles in Bangalore, across India, or internationally.",
  facts: [
    { label: "Degree", value: "B.E. CSE (2023–2027)" },
    { label: "CGPA", value: "8.5 / 10" },
    { label: "Target Roles", value: "Backend / Full-Stack" },
    { label: "Primary DSA", value: "Java (57 LeetCode)" },
  ],
};

export const WHAT_I_BUILD = [
  {
    id: "saas",
    category: "Full-Stack Web Apps",
    title: "MERN & Supabase Products",
    description:
      "Production tools for real businesses and student clubs — GST invoicing, role-based dashboards, A4 PDF generation, and clean CRUD APIs.",
    accent: "#4db6ac",
    stack: ["React (Vite)", "Node.js", "MongoDB", "Supabase"],
    previewLines: [
      "GET  /api/invoices/next-number  200",
      "POST /api/auth/login            JWT + RBAC",
      "OUT  GSTR-1 JSON + Merged A4 PDF",
    ],
  },
  {
    id: "realtime",
    category: "Real-Time & Cloud",
    title: "Collaborative & Containerized Systems",
    description:
      "Multi-user editing powered by Yjs CRDTs and Socket.IO, packaged in Docker containers and deployed to AWS EC2 with ECR & IAM.",
    accent: "#7ea8be",
    stack: ["Monaco", "Yjs CRDT", "Socket.IO", "Docker + AWS EC2"],
    previewLines: [
      "WS   room:syncpad-42  CRDT delta 4ms",
      "ECR  push syncpad:latest -> EC2",
      "IAM  least-privilege role attached",
    ],
  },
  {
    id: "payments",
    category: "Payments & Integrity",
    title: "Webhooks & Transactional Backends",
    description:
      "Double-entry MongoDB ledgers with atomic sessions and idempotency keys, plus Razorpay webhook pipelines with automated sheet sync.",
    accent: "#d6b284",
    stack: ["Express", "Atomic Sessions", "Razorpay", "Apps Script"],
    previewLines: [
      "TXN  DEBIT sender  | CREDIT receiver",
      "KEY  idempotency:tx_98f1 -> committed",
      "HOOK razorpay.payment.captured -> OK",
    ],
  },
];

// Top 4 featured projects (large stacked cards).
// Note: Khansa Invoice App intentionally has NO live link (private supplier app without login).
export const FEATURED_PROJECTS = [
  {
    id: "khansa-invoices",
    index: "01",
    title: "Khansa Invoice App",
    subtitle: "Free GST billing web app used by a real supplier business",
    description:
      "Built for day-to-day supplier billing without third-party SaaS fees. Auto-fills HSN codes and GST rates from saved item catalogs, auto-increments invoice numbers, formats clean A4 print layouts, exports GSTR-1 data, and merges monthly invoices into a single PDF.",
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
    githubUrl: "https://github.com/MD-NABEEL-T/invoice-app",
    liveUrl: null,
    note: "Live link omitted intentionally (private supplier tool with no login wall).",
    slides: [
      {
        label: "Invoice Editor",
        title: "Auto-filled HSN / GST & Sequential Numbering",
        summary: "Selects catalog items, computes CGST/SGST splits automatically, and increments invoice IDs reliably.",
        metrics: ["HSN Auto-Fill", "Auto-Increment ID", "Supabase Storage"],
      },
      {
        label: "Print & Compliance",
        title: "A4 Print Layout, GSTR-1 Export & Merged PDF",
        summary: "Generates ready-to-print A4 tax invoices and exports monthly GSTR-1 summaries + combined PDFs for filing.",
        metrics: ["A4 Print View", "GSTR-1 Export", "Monthly PDF Merge"],
      },
    ],
  },
  {
    id: "c3-platform",
    index: "02",
    title: "C3 Club Platform",
    subtitle: "Full-stack management system & animated public site for CAHCET's CSE club",
    description:
      "Full-stack platform for Campus to Corporate (C3). Handles member authentication via JWT, role-based access control for club leads and members, Cloudinary media uploads, and MongoDB Atlas persistence — paired with a GSAP, Lenis, and canvas starfield public site.",
    stack: ["React (Vite)", "Node.js", "Express", "MongoDB Atlas", "JWT", "Cloudinary", "GSAP", "Lenis"],
    githubUrl: "https://github.com/MD-NABEEL-T/campustocorporateclub-c3-",
    liveUrl: "https://campus-to-corporate-three.vercel.app/",
    slides: [
      {
        label: "Public Showcase",
        title: "Canvas Starfield + GSAP ScrollTrigger & Lenis",
        summary: "Smooth-scrolled public landing experience introducing club domains, events, and registrations.",
        metrics: ["Canvas Starfield", "GSAP + Lenis", "Vercel Frontend"],
      },
      {
        label: "Portal & RBAC",
        title: "JWT Authentication & Role-Based Dashboards",
        summary: "Protected member and admin routes with Cloudinary asset uploads and MongoDB Atlas storage.",
        metrics: ["JWT + RBAC", "Cloudinary Uploads", "MongoDB Atlas"],
      },
    ],
  },
  {
    id: "backend-ledger",
    index: "03",
    title: "Backend Ledger",
    subtitle: "Double-entry ledger & wallet system built with atomic MongoDB transactions",
    description:
      "Financial transaction engine modeled on banking double-entry principles instead of mutable balance fields. Every transfer records immutable DEBIT and CREDIT entries inside an atomic MongoDB session with idempotency keys, derives balances live via aggregation, blacklists JWTs on logout, and includes a React 'How it works' UI.",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose Sessions", "JWT", "React", "Render"],
    githubUrl: "https://github.com/MD-NABEEL-T/Backend-Ledger",
    liveUrl: "https://backend-ledger-xch2.onrender.com",
    slides: [
      {
        label: "Ledger Integrity",
        title: "Immutable DEBIT / CREDIT Entries + Aggregation",
        summary: "Schema hooks block updates/deletes; live balances are computed on demand from credit minus debit totals.",
        metrics: ["Double-Entry", "Immutable Schema", "Live Aggregation"],
      },
      {
        label: "Concurrency & Auth",
        title: "Idempotency Keys, Atomic Sessions & Token Blacklist",
        summary: "Prevents duplicate transfers on retries, rolls back partial failures atomically, and invalidates JWTs at logout.",
        metrics: ["Idempotent API", "Atomic Transactions", "JWT Blacklist"],
      },
    ],
  },
  {
    id: "syncpad",
    index: "04",
    title: "SyncPad",
    subtitle: "Real-time collaborative code editor deployed with Docker on AWS EC2",
    description:
      "Multi-user browser code editor built around Monaco Editor, Yjs CRDT for conflict-free concurrent document edits, and Socket.IO for live cursor synchronization across connected sessions. Containerized with Docker and deployed on AWS EC2 using ECR and IAM roles.",
    stack: ["React", "Monaco Editor", "Yjs (CRDT)", "Socket.IO", "Node.js", "Docker", "AWS EC2", "ECR"],
    githubUrl: "https://github.com/MD-NABEEL-T/SyncPad",
    liveUrl: "http://13.233.206.8:4000/",
    slides: [
      {
        label: "CRDT Sync",
        title: "Monaco Editor + Yjs Conflict-Free Editing",
        summary: "Concurrent edits merge cleanly across clients without locking, paired with live remote cursor tracking.",
        metrics: ["Monaco Editor", "Yjs CRDT", "Socket.IO Cursors"],
      },
      {
        label: "Cloud Deployment",
        title: "Docker Image Pushed to ECR & Running on EC2",
        summary: "Containerized runtime shipped via Amazon ECR with IAM permissions onto an AWS EC2 instance.",
        metrics: ["Dockerized", "AWS ECR + IAM", "EC2 Hosted"],
      },
    ],
  },
];

// Compact projects & hackathons (Flip Cards)
export const OTHER_PROJECTS = [
  {
    id: "azhkadalil",
    title: "Azhkadalil Oru Payanam",
    badge: "Solo Build · 20 Users",
    roleNote: "Built solo (frontend + backend)",
    summary:
      "Event registration site with GSAP + 2D canvas visuals, Express backend, Razorpay checkout & webhooks, and automated Google Sheets sync.",
    stack: ["Node.js", "Express", "Razorpay", "Google Sheets", "GSAP"],
    liveUrl: "https://azhkadalilorupayanam.vercel.app",
    githubUrl: "https://github.com/MD-NABEEL-T/TheAtlantisProtocol",
  },
  {
    id: "vinvelil",
    title: "Vinvelil Oru Payanam 2.0",
    badge: "Backend Only · 15 Users",
    roleNote: "Built backend only (3D frontend by teammates)",
    summary:
      "IARRD astronomy workshop platform. I engineered the Node/Express API, Razorpay payment verification, and webhook pipeline; teammates built the 3D frontend.",
    stack: ["Node.js", "Express", "Razorpay Webhooks", "Apps Script"],
    liveUrl: "https://vinvelil-workshop2.vercel.app/",
    githubUrl: "https://github.com/MD-NABEEL-T/vinvelil-workshop2",
  },
  {
    id: "fastfoodius",
    title: "Fast & Foodious (Canteen App)",
    badge: "Realtime Queue · Razorpay",
    roleNote: "Token-based canteen ordering system",
    summary:
      "Students sign in via Firebase Auth, order from live menu stock, pay via Razorpay UPI/cards, and track daily pickup tokens in realtime.",
    stack: ["Node.js", "Express", "Firebase", "Razorpay", "Bootstrap"],
    liveUrl: "https://fastfoodius-81742.web.app",
    githubUrl: "https://github.com/MD-NABEEL-T/fastfoodius",
  },
  {
    id: "hackathons",
    title: "FeedChain & AvengerCore",
    badge: "Hackathons · 24h & 36h",
    roleNote: "Team builds under hackathon deadlines",
    summary:
      "FeedChain (IDC Nexus'26, Top 25/125 teams, 24h, team of 5): food-donation matching platform. AvengerCore (DevsHouse'25 VIT Chennai, Top 65/5000+ teams, 36h, team of 4): AI fraud-detection app.",
    stack: ["TypeScript", "React", "Node.js", "Team Sprints"],
    liveUrl: null,
    githubUrl: "https://github.com/MD-NABEEL-T/FeedChain",
  },
];

export const SKILLS_MARQUEE = [
  "MongoDB",
  "Express",
  "React (Vite)",
  "Node.js",
  "Tailwind CSS",
  "JavaScript",
  "Java (DSA)",
  "SQL",
  "JWT",
  "Socket.IO",
  "Yjs",
  "Docker",
  "AWS EC2 / ECR",
  "Supabase",
  "Firebase",
  "Razorpay",
  "Cloudinary",
  "Google Apps Script",
  "GSAP + ScrollTrigger",
  "Motion",
  "Lenis",
];

export const SKILL_GROUPS = [
  {
    label: "Core Stack",
    items: ["MongoDB", "Express", "React (Vite)", "Node.js", "Tailwind CSS", "JavaScript"],
  },
  {
    label: "Integrations & Realtime",
    items: ["JWT", "Socket.IO", "Yjs", "Firebase", "Supabase", "Razorpay", "Cloudinary", "Google Apps Script"],
  },
  {
    label: "Cloud, Motion & DSA",
    items: ["Docker", "AWS (EC2 / ECR)", "GSAP + ScrollTrigger", "Motion", "Lenis", "Java (DSA)", "SQL"],
  },
];

export const EXPERIENCES = [
  {
    role: "Full-Stack Developer Intern",
    org: "Azero Tech",
    mode: "On-site · Vellore",
    period: "Jun 2026 – Jul 2026",
    summary:
      "Worked in a team of 8 building a Hospital Management SaaS prototype. Contributed the Doctor module, patient record views, and responsive React admin dashboards alongside Figma UI work.",
    link: { label: "HMS Demo", url: "https://hms-ecosystem.vercel.app/" },
    repo: { label: "GitHub", url: "https://github.com/MD-NABEEL-T/HMS" },
  },
  {
    role: "Software Lead",
    org: "IARRD",
    mode: "Remote",
    period: "Mar 2026 – Aug 2026",
    summary:
      "Led technical delivery for two live workshop sites: built Azhkadalil Oru Payanam solo (frontend + backend, 20 paid users) and engineered the Razorpay backend & post-payment Google Apps Script workflows for Vinvelil Oru Payanam 2.0 (15 paid users).",
    link: { label: "Azhkadalil Live", url: "https://azhkadalilorupayanam.vercel.app" },
  },
  {
    role: "Vice President",
    org: "C3 (Campus to Corporate)",
    mode: "CAHCET · CSE Technical Club",
    period: "2026 – Present",
    summary:
      "Leading the college's CSE technical club. Organized technical sessions, workshops for junior students, and a campus mini hackathon alongside building the C3 club platform.",
    link: { label: "C3 Platform", url: "https://campus-to-corporate-three.vercel.app/" },
  },
  {
    role: "Additional Projects & Internships",
    org: "Ausdauer CRM / Task Portal & EVENT/24",
    mode: "Frontend & Portal Builds",
    period: "2026",
    summary:
      "Built frontend views and admin dashboards for the Ausdauer CRM / Task Portal and contributed to the EVENT/24 event portal.",
    repo: { label: "Ausdauer Repo", url: "https://github.com/MD-NABEEL-T/ausdauer-task-portal" },
  },
];
