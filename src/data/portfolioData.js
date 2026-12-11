export const PROFILE = {
  name: "Mohammed Nabeel T",
  shortName: "Nabeel",
  role: "Full-Stack Developer",
  pitch:
    "Final-year CSE student (8.5 CGPA). I build MERN apps, real-time collaborative tools, and transactional backends.",
  location: "Melvisharam, Tamil Nadu",
  statusText: "Open to work: Bangalore / Chennai / India & International",
  email: "tmdnabeel4656.tmn@gmail.com",
  phone: "9994023366",
  phoneDisplay: "+91 99940 23366",
  whatsappUrl:
    "https://wa.me/919994023366?text=Hi%20Nabeel%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.",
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
    "I'm Nabeel — final-year B.E. CSE student (2023–2027, CGPA 8.5) at CAHCET. I build full-stack MERN applications, payment and ledger backends, and Dockerized AWS EC2 deployments.",
};

export const WHAT_I_BUILD = [
  {
    id: "saas",
    category: "Full-Stack Web Apps",
    title: "MERN & Supabase Products",
    description:
      "GST billing, role-based dashboards, A4 PDF generation, and REST APIs built for real businesses and clubs.",
    accent: "#17594a",
    stack: ["React (Vite)", "Node.js", "MongoDB", "Supabase"],
    previewLines: [
      "GET  /api/invoices/next  200 OK",
      "POST /api/auth/login     JWT + RBAC",
      "OUT  GSTR-1 + Merged A4 PDF",
    ],
  },
  {
    id: "realtime",
    category: "Real-Time & Cloud",
    title: "Collaborative & Dockerized Systems",
    description:
      "Conflict-free multi-user editing with Yjs CRDT and Socket.IO, deployed via Docker and ECR on AWS EC2.",
    accent: "#2c5d7c",
    stack: ["Monaco", "Yjs CRDT", "Socket.IO", "Docker + EC2"],
    previewLines: [
      "WS   room:syncpad-42  delta 4ms",
      "ECR  push syncpad:latest -> EC2",
      "IAM  role attached",
    ],
  },
  {
    id: "payments",
    category: "Payments & Integrity",
    title: "Webhooks & Ledger Backends",
    description:
      "Double-entry MongoDB ledgers with atomic sessions and idempotency keys, plus Razorpay webhook workflows.",
    accent: "#b85d3b",
    stack: ["Express", "Atomic Sessions", "Razorpay", "Apps Script"],
    previewLines: [
      "TXN  DEBIT sender | CREDIT receiver",
      "KEY  idempotency:tx_98f1 -> OK",
      "HOOK razorpay.payment.captured",
    ],
  },
];

// Top 4 featured projects (large stacked cards).
// Khansa Invoice App intentionally has NO live link (private supplier app without login).
export const FEATURED_PROJECTS = [
  {
    id: "khansa-invoices",
    index: "01",
    title: "Khansa Invoice App",
    subtitle: "Free GST billing app for a real supplier business",
    description:
      "Auto-fills HSN codes and GST rates, auto-increments invoice numbers, formats A4 print layouts, exports GSTR-1 data, and merges monthly PDFs.",
    stack: ["React", "Vite", "Tailwind", "Supabase", "Vercel"],
    githubUrl: "https://github.com/MD-NABEEL-T/invoice-app",
    liveUrl: null,
    note: "Private supplier tool — GitHub repo only (no live link).",
    slides: [
      {
        label: "Billing Flow",
        title: "HSN / GST Auto-Fill & Sequential IDs",
        summary: "Computes tax splits from catalog items and increments invoice numbers reliably.",
        metrics: ["HSN Auto-Fill", "Auto-Increment", "Supabase"],
      },
      {
        label: "Print & Tax",
        title: "A4 Print, GSTR-1 Export & Merged PDF",
        summary: "Ready-to-print A4 tax invoices and monthly combined PDFs for GST filing.",
        metrics: ["A4 Print", "GSTR-1 Export", "PDF Merge"],
      },
    ],
  },
  {
    id: "c3-platform",
    index: "02",
    title: "C3 Club Platform",
    subtitle: "Full-stack club management & animated public site",
    description:
      "JWT auth with role-based access control, Cloudinary uploads, and MongoDB Atlas — paired with a custom canvas starfield, GSAP, and Lenis public site.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas", "JWT", "Cloudinary", "GSAP", "Lenis"],
    githubUrl: "https://github.com/MD-NABEEL-T/campustocorporateclub-c3-",
    liveUrl: "https://campus-to-corporate-three.vercel.app/",
    slides: [
      {
        label: "Public Site",
        title: "Canvas Starfield + GSAP & Lenis",
        summary: "Smooth-scrolled showcase for club domains, events, and registrations.",
        metrics: ["Starfield", "GSAP + Lenis", "Vercel"],
      },
      {
        label: "Club Portal",
        title: "JWT Auth & Role-Based Dashboards",
        summary: "Protected member/lead routes with Cloudinary uploads and Atlas storage.",
        metrics: ["JWT + RBAC", "Cloudinary", "MongoDB Atlas"],
      },
    ],
  },
  {
    id: "backend-ledger",
    index: "03",
    title: "Backend Ledger",
    subtitle: "Double-entry ledger & wallet system",
    description:
      "Immutable DEBIT/CREDIT ledger entries inside atomic MongoDB sessions, idempotent transfers, live balance aggregation, JWT token blacklisting, and a React 'How it works' UI.",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "React", "Render"],
    githubUrl: "https://github.com/MD-NABEEL-T/Backend-Ledger",
    liveUrl: "https://backend-ledger-xch2.onrender.com",
    slides: [
      {
        label: "Accounting",
        title: "Immutable Double-Entry & Live Aggregation",
        summary: "Schema hooks block edits/deletes; balances derive live from credit minus debit entries.",
        metrics: ["Double-Entry", "Immutable", "Aggregation"],
      },
      {
        label: "Reliability",
        title: "Idempotency Keys, Sessions & Blacklist",
        summary: "Safe retries on transfers, atomic rollbacks, and invalidated JWTs on logout.",
        metrics: ["Idempotent", "Atomic Txns", "JWT Blacklist"],
      },
    ],
  },
  {
    id: "syncpad",
    index: "04",
    title: "SyncPad",
    subtitle: "Real-time collaborative editor on AWS EC2",
    description:
      "Multi-user code editor using Monaco, Yjs (CRDT) for conflict-free editing, and Socket.IO for live cursors — containerized with Docker and deployed on AWS EC2.",
    stack: ["React", "Monaco", "Yjs", "Socket.IO", "Node.js", "Docker", "AWS EC2"],
    githubUrl: "https://github.com/MD-NABEEL-T/SyncPad",
    liveUrl: "http://13.233.206.8:4000/",
    slides: [
      {
        label: "Editor",
        title: "Monaco + Yjs CRDT & Live Cursors",
        summary: "Concurrent edits merge cleanly across peers with real-time cursor presence.",
        metrics: ["Monaco", "Yjs CRDT", "Socket.IO"],
      },
      {
        label: "Cloud",
        title: "Dockerized & Hosted via ECR on EC2",
        summary: "Container image pushed to Amazon ECR with IAM roles running on EC2.",
        metrics: ["Docker", "ECR + IAM", "AWS EC2"],
      },
    ],
  },
];

// Compact projects & hackathons (Flip Cards)
export const OTHER_PROJECTS = [
  {
    id: "azhkadalil",
    title: "Azhkadalil Oru Payanam",
    badge: "Solo · 20 Users",
    roleNote: "Built solo (frontend + backend)",
    summary:
      "Event site with GSAP + 2D canvas visuals, Node/Express API, Razorpay checkout, and Google Sheets automation.",
    stack: ["Node.js", "Express", "Razorpay", "Sheets", "GSAP"],
    liveUrl: "https://azhkadalilorupayanam.vercel.app",
    githubUrl: "https://github.com/MD-NABEEL-T/TheAtlantisProtocol",
  },
  {
    id: "vinvelil",
    title: "Vinvelil Oru Payanam 2.0",
    badge: "Backend Only · 15 Users",
    roleNote: "Backend by me (3D UI by teammates)",
    summary:
      "IARRD astronomy workshop site. I built the Node/Express API and Razorpay webhooks; teammates built the 3D frontend.",
    stack: ["Node.js", "Express", "Razorpay", "Apps Script"],
    liveUrl: "https://vinvelil-workshop2.vercel.app/",
    githubUrl: "https://github.com/MD-NABEEL-T/vinvelil-workshop2",
  },
  {
    id: "fastfoodius",
    title: "Fast & Foodious",
    badge: "Canteen App · Live",
    roleNote: "Realtime token ordering system",
    summary:
      "Firebase Auth, live stock menu, Razorpay UPI/card verification, and pickup token queue tracking.",
    stack: ["Node.js", "Express", "Firebase", "Razorpay"],
    liveUrl: "https://fastfoodius-81742.web.app",
    githubUrl: "https://github.com/MD-NABEEL-T/fastfoodius",
  },
  {
    id: "hackathons",
    title: "FeedChain & AvengerCore",
    badge: "Hackathons · 24h / 36h",
    roleNote: "IDC Nexus'26 & DevsHouse'25",
    summary:
      "FeedChain (team of 5, 24h, Top 25/125): food-donation matching. AvengerCore (team of 4, 36h, Top 65/5000+): AI fraud detection.",
    stack: ["TypeScript", "React", "Node.js", "Sprints"],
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
      "Built the Doctor module, patient record views, and React admin dashboards on a Hospital Management SaaS in an 8-person team.",
    link: { label: "HMS Demo", url: "https://hms-ecosystem.vercel.app/" },
    repo: { label: "GitHub", url: "https://github.com/MD-NABEEL-T/HMS" },
  },
  {
    role: "Software Lead",
    org: "IARRD",
    mode: "Remote",
    period: "Mar 2026 – Aug 2026",
    summary:
      "Delivered two live event platforms: built Azhkadalil Oru Payanam solo (20 paid users) and the Razorpay backend + webhook automation for Vinvelil Oru Payanam 2.0 (15 paid users).",
    link: { label: "Azhkadalil Live", url: "https://azhkadalilorupayanam.vercel.app" },
  },
  {
    role: "Vice President",
    org: "C3 (Campus to Corporate)",
    mode: "CAHCET · CSE Technical Club",
    period: "2026 – Present",
    summary:
      "Organized technical workshops, junior sessions, and a campus mini hackathon alongside building the C3 club platform.",
    link: { label: "C3 Platform", url: "https://campus-to-corporate-three.vercel.app/" },
  },
  {
    role: "Ausdauer CRM / Task Portal & EVENT/24",
    org: "Frontend & Portal Builds",
    mode: "Internship / Club Work",
    period: "2026",
    summary:
      "Built frontend views and task workflows for the Ausdauer CRM / Task Portal and contributed to the EVENT/24 portal.",
    repo: { label: "Ausdauer Repo", url: "https://github.com/MD-NABEEL-T/ausdauer-task-portal" },
  },
];
