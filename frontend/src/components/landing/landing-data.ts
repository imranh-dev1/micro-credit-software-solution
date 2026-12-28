export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Problem Overview", href: "#problems" },
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Developer", href: "#about-developer" },
  { label: "Our Solution", href: "#why-us" },
  { label: "Contact", href: "#contact" },
] as const;

export const CONTACT = {
  name: "Imran Hossain",
  role: "Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "imranh.dev1@email.com",
  phone: "+880 1646-048556",
  whatsapp: "https://wa.me/8801646048556",
  linkedin: "https://linkedin.com/in/imranh-dev1",
  github: "https://github.com/imranh-dev1",
  portfolio: "https://imranh-dev-portfolio.vercel.app",
} as const;

export type IconKey =
  | "clipboard"
  | "calendar"
  | "users"
  | "fileChart"
  | "calculator"
  | "activity"
  | "building"
  | "clock"
  | "userCheck"
  | "filePlus"
  | "banknote"
  | "listChecks"
  | "wallet"
  | "percent"
  | "rotateCcw"
  | "gitBranch"
  | "shieldCheck"
  | "barChart"
  | "layoutDashboard"
  | "history"
  | "heartHandshake"
  | "landmark"
  | "handshake"
  | "coins"
  | "community"
  | "layers"
  | "zap"
  | "eye"
  | "folder"
  | "gauge"
  | "sparkles"
  | "code";

export interface Problem {
  number: string;
  title: string;
  challenge: string;
  approach: string;
  icon: IconKey;
}

export const PROBLEMS: Problem[] = [
  {
    number: "01",
    title: "Manual Loan Management",
    challenge:
      "Paper registers and spreadsheets make loan terms easy to misplace or misread.",
    approach:
      "A single structured record for each loan keeps approvals, amounts, and terms together.",
    icon: "clipboard",
  },
  {
    number: "02",
    title: "Difficult Installment Tracking",
    challenge:
      "Due dates, partial payments, and arrears are hard to reconcile week by week.",
    approach:
      "Planned installment schedules surface upcoming dues and overdue balances clearly.",
    icon: "calendar",
  },
  {
    number: "03",
    title: "Disorganized Borrower Records",
    challenge:
      "Scattered member files slow down identity checks and follow-up.",
    approach:
      "Structured borrower profiles are designed to keep contact, guardian, and loan history linked.",
    icon: "users",
  },
  {
    number: "04",
    title: "Delayed Collection Reports",
    challenge:
      "Daily totals often wait for someone to compile figures by hand.",
    approach:
      "Collection summaries are planned to update as transactions are recorded.",
    icon: "fileChart",
  },
  {
    number: "05",
    title: "Financial Calculation Errors",
    challenge:
      "Hand-calculated interest and balances introduce avoidable discrepancies.",
    approach:
      "Consistent, rule-based calculations are intended to replace repetitive manual arithmetic.",
    icon: "calculator",
  },
  {
    number: "06",
    title: "Lack of Real-Time Business Insights",
    challenge:
      "Managers often see portfolio health only after reports are assembled.",
    approach:
      "An overview dashboard is planned to show disbursement, collections, and exposure together.",
    icon: "activity",
  },
  {
    number: "07",
    title: "Inefficient Branch Management",
    challenge:
      "Coordinating records and staff across branches adds operational friction.",
    approach:
      "Branch-scoped views and role-based access are designed to keep teams aligned.",
    icon: "building",
  },
  {
    number: "08",
    title: "Time-Consuming Administrative Work",
    challenge:
      "Repeated data entry takes staff time away from serving borrowers.",
    approach:
      "Reusable records and clear workflows aim to cut duplicate work across daily tasks.",
    icon: "clock",
  },
];

export interface Feature {
  title: string;
  description: string;
  icon: IconKey;
  group:
    | "Borrowers & Loans"
    | "Collections & Savings"
    | "Organization & Access"
    | "Insights";
}

export const FEATURES: Feature[] = [
  {
    title: "Borrower Management",
    description:
      "Maintain structured member profiles with contact, guardian, identity, and loan history in one place.",
    icon: "userCheck",
    group: "Borrowers & Loans",
  },
  {
    title: "Loan Application Management",
    description:
      "Track applications from submission through review, approval, and rejection with a clear status trail.",
    icon: "filePlus",
    group: "Borrowers & Loans",
  },
  {
    title: "Loan Disbursement Tracking",
    description:
      "Record released funds, disbursement dates, and linked repayment schedules for every approved loan.",
    icon: "banknote",
    group: "Borrowers & Loans",
  },
  {
    title: "Installment Management",
    description:
      "Plan installment due dates and monitor paid, pending, and overdue amounts per borrower.",
    icon: "listChecks",
    group: "Borrowers & Loans",
  },
  {
    title: "Collection Management",
    description:
      "Log collections against the right installment and keep daily field activity visible to the team.",
    icon: "wallet",
    group: "Collections & Savings",
  },
  {
    title: "Savings Management",
    description:
      "Track member savings deposits and withdrawals alongside their loan records.",
    icon: "coins",
    group: "Collections & Savings",
  },
  {
    title: "Interest Calculation",
    description:
      "Apply consistent, transparent interest rules to reduce manual calculation errors.",
    icon: "percent",
    group: "Collections & Savings",
  },
  {
    title: "Repayment Tracking",
    description:
      "See remaining balances and repayment progress across active loans at a glance.",
    icon: "rotateCcw",
    group: "Collections & Savings",
  },
  {
    title: "Branch Management",
    description:
      "Organize members, staff, and activity by branch for clearer multi-branch oversight.",
    icon: "gitBranch",
    group: "Organization & Access",
  },
  {
    title: "Staff & Employee Management",
    description:
      "Keep employee records, designations, and branch assignments in a centralized directory.",
    icon: "users",
    group: "Organization & Access",
  },
  {
    title: "User Roles & Permissions",
    description:
      "Support role-based access so administrators, branch managers, and staff see what they need.",
    icon: "shieldCheck",
    group: "Organization & Access",
  },
  {
    title: "Transaction History",
    description:
      "Maintain an auditable chronological record of disbursements, collections, and savings activity.",
    icon: "history",
    group: "Organization & Access",
  },
  {
    title: "Financial Reports",
    description:
      "Generate structured summaries of disbursement, collection, outstanding loans, and branch performance.",
    icon: "fileChart",
    group: "Insights",
  },
  {
    title: "Dashboard & Analytics",
    description:
      "Bring key portfolio indicators and trends into a single decision-ready overview.",
    icon: "layoutDashboard",
    group: "Insights",
  },
];

export const FEATURE_GROUPS = [
  "Borrowers & Loans",
  "Collections & Savings",
  "Organization & Access",
  "Insights",
] as const;

export interface Step {
  step: string;
  title: string;
  description: string;
  icon: IconKey;
}

export const HOW_IT_WORKS: Step[] = [
  {
    step: "01",
    title: "Register Your Organization",
    description:
      "Set up your organization, branches, and user roles to reflect how your team works.",
    icon: "building",
  },
  {
    step: "02",
    title: "Add Borrowers & Loan Information",
    description:
      "Create borrower records and enter loan amounts, terms, and installment schedules.",
    icon: "users",
  },
  {
    step: "03",
    title: "Manage Loans & Installments",
    description:
      "Record disbursements, track repayments, and log collections as they happen.",
    icon: "listChecks",
  },
  {
    step: "04",
    title: "Monitor Collections & Reports",
    description:
      "Review portfolio indicators, branch activity, and financial summaries from one dashboard.",
    icon: "barChart",
  },
];

export interface Audience {
  title: string;
  description: string;
  icon: IconKey;
  focus: string[];
}

export const AUDIENCES: Audience[] = [
  {
    title: "NGOs",
    description:
      "Keep field-level borrower records and repayment activity organized in one shared workspace.",
    icon: "heartHandshake",
    focus: [
      "Borrower Management",
      "Collection Management",
      "Transaction History",
    ],
  },
  {
    title: "Microfinance Institutions",
    description:
      "Support structured loan, installment, and collection workflows as portfolios grow.",
    icon: "landmark",
    focus: [
      "Loan Disbursement Tracking",
      "Installment Management",
      "Financial Reports",
    ],
  },
  {
    title: "Cooperative Societies",
    description:
      "Maintain clearer member savings, contribution, and loan balances with less manual reconciliation.",
    icon: "handshake",
    focus: ["Savings Management", "Repayment Tracking", "Transaction History"],
  },
  {
    title: "Micro-Credit Organizations",
    description:
      "Bring disbursement tracking and collection reporting into a single view for daily decisions.",
    icon: "coins",
    focus: [
      "Dashboard & Analytics",
      "Collection Management",
      "Financial Reports",
    ],
  },
  {
    title: "Community Financial Organizations",
    description:
      "Give small teams a consistent way to record transactions and review operational performance.",
    icon: "community",
    focus: [
      "Staff & Employee Management",
      "User Roles & Permissions",
      "Branch Management",
    ],
  },
];

export interface Benefit {
  number: string;
  title: string;
  description: string;
  icon: IconKey;
}

export const BENEFITS: Benefit[] = [
  {
    number: "01",
    title: "Centralized Management",
    description:
      "Borrowers, loans, installments, and collections in one structured system.",
    icon: "layers",
  },
  {
    number: "02",
    title: "Reduced Manual Work",
    description:
      "Fewer duplicate entries and less reliance on paper registers or ad-hoc sheets.",
    icon: "zap",
  },
  {
    number: "03",
    title: "Better Financial Tracking",
    description:
      "Clear visibility into disbursed amounts, collections, and outstanding balances.",
    icon: "eye",
  },
  {
    number: "04",
    title: "Improved Data Organization",
    description:
      "Consistent records that are easier to search, review, and maintain.",
    icon: "folder",
  },
  {
    number: "05",
    title: "Transparent Operations",
    description:
      "Role-based access and transaction history support clearer accountability.",
    icon: "shieldCheck",
  },
  {
    number: "06",
    title: "Faster Reporting",
    description:
      "Summaries designed to be ready when you need them, not after days of compilation.",
    icon: "gauge",
  },
  {
    number: "07",
    title: "User-Friendly Interface",
    description:
      "Clean layouts built for everyday use by branch staff and managers alike.",
    icon: "sparkles",
  },
  {
    number: "08",
    title: "Scalable Software Architecture",
    description:
      "Modular full-stack foundations intended to grow with your organization.",
    icon: "code",
  },
];

export const DEVELOPER = {
  name: CONTACT.name,
  role: CONTACT.role,
  location: CONTACT.location,
  summary:
    "Full Stack Developer with 1.5+ years of experience building scalable SaaS and marketplace applications using React, Next.js, TypeScript, Node.js, and PostgreSQL. Experienced in developing RESTful APIs, implementing secure authentication and role-based access control, and integrating third-party services such as Stripe, with a strong focus on backend architecture, performance optimization, and maintainable web applications.",
  experience: [
    {
      role: "Web Development Intern (Part-Time, Remote)",
      company: "Zidio Development",
      location: "Bengaluru, India",
      period: "Sep 2026 – Dec 2026",
      highlights: [
        "Built modular full-stack features using Next.js, TypeScript, and Node.js in a remote Agile team.",
        "Engineered reusable, responsive UI components with React and Tailwind CSS, improving frontend development speed.",
        "Developed RESTful APIs with Express.js backed by PostgreSQL and MongoDB.",
      ],
    },
    {
      role: "Front-End Developer",
      company: "Softvence Agency IT",
      location: "Dhaka, Bangladesh",
      period: "Jun 2025 – Aug 2026",
      highlights: [
        "Developed and maintained core SaaS features using React, Next.js, and Node.js for a platform serving 25K+ active users.",
        "Built RESTful APIs and optimized PostgreSQL queries, reducing average API response time by 35%.",
        "Implemented JWT authentication and role-based access control (RBAC) to secure multi-tenant user workflows.",
      ],
    },
  ],
  skills: [
    {
      label: "Frontend",
      items: [
        "React.js",
        "Next.js (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Redux",
        "TanStack Query",
      ],
    },
    {
      label: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "NestJS",
        "REST APIs",
        "JWT Authentication",
        "RBAC",
        "Redis",
      ],
    },
    {
      label: "Databases & ORM",
      items: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Prisma ORM",
        "Mongoose",
        "SQL",
      ],
    },
    {
      label: "Cloud, AI & Tooling",
      items: [
        "AWS",
        "Docker",
        "Vercel",
        "Firebase",
        "GitHub Actions",
        "Stripe",
        "Jest",
        "Postman",
      ],
    },
  ],
  projects: [
    {
      name: "Rental Property Management Platform",
      description:
        "Full-stack marketplace with Tenant, Landlord, and Admin portals, Stripe Checkout, and RBAC.",
      href: "https://rent-nest-liart.vercel.app",
      linkLabel: "Live demo",
      secondaryHref: "https://github.com/imranh-dev1/Rent_Nest_Frontend",
      secondaryLabel: "Frontend",
    },
    {
      name: "Project Review and Evaluation Platform",
      description:
        "Submission, reviewer evaluation, and feedback workflows with role-based dashboards and audit logs.",
      href: "https://dev-review-frontend.vercel.app",
      linkLabel: "Live demo",
      secondaryHref: "https://github.com/imranh-dev1/Dev-Review",
      secondaryLabel: "Source",
    },
  ],
  languages: "Bangla (Native) · English (Intermediate)",
  approach:
    "My approach centers on modular architecture, clear TypeScript contracts, thoughtful database design, and interfaces that stay simple for daily users. Performance, maintainability, and secure role-based access are treated as foundations rather than afterthoughts.",
} as const;

// Illustrative marketing preview figures — not real organizational data.
export const DEMO_METRICS = [
  {
    label: "Total Loan Disbursed",
    value: 2485000,
    prefix: "৳",
    trend: "+12.4%",
    tone: "blue",
  },
  {
    label: "Active Borrowers",
    value: 1248,
    prefix: "",
    trend: "+8.1%",
    tone: "teal",
  },
  {
    label: "Total Collections",
    value: 1936400,
    prefix: "৳",
    trend: "+15.2%",
    tone: "teal",
  },
  {
    label: "Outstanding Loans",
    value: 548600,
    prefix: "৳",
    trend: "-4.3%",
    tone: "amber",
  },
] as const;

export const DEMO_TRANSACTIONS = [
  {
    id: "TXN-2048",
    member: "Member #MC-1042",
    type: "Installment",
    branch: "Dhaka Central",
    amount: "৳2,500",
    status: "Collected",
  },
  {
    id: "TXN-2047",
    member: "Member #MC-1187",
    type: "Savings Deposit",
    branch: "Mirpur",
    amount: "৳1,000",
    status: "Collected",
  },
  {
    id: "TXN-2046",
    member: "Member #MC-0964",
    type: "Loan Disbursement",
    branch: "Dhaka Central",
    amount: "৳25,000",
    status: "Disbursed",
  },
  {
    id: "TXN-2045",
    member: "Member #MC-1305",
    type: "Installment",
    branch: "Uttara",
    amount: "৳3,200",
    status: "Pending",
  },
] as const;

export const DEMO_MONTHLY = [
  { month: "Jan", disbursed: 64, collected: 48 },
  { month: "Feb", disbursed: 72, collected: 56 },
  { month: "Mar", disbursed: 68, collected: 62 },
  { month: "Apr", disbursed: 86, collected: 71 },
  { month: "May", disbursed: 92, collected: 79 },
  { month: "Jun", disbursed: 98, collected: 88 },
] as const;

export const DEMO_LOANS = [
  {
    id: "LN-2084",
    member: "Member #MC-1042",
    amount: "৳30,000",
    term: "12 months",
    progress: 64,
    status: "Active",
  },
  {
    id: "LN-2083",
    member: "Member #MC-1187",
    amount: "৳45,000",
    term: "18 months",
    progress: 22,
    status: "Active",
  },
  {
    id: "LN-2082",
    member: "Member #MC-0964",
    amount: "৳25,000",
    term: "10 months",
    progress: 100,
    status: "Completed",
  },
  {
    id: "LN-2081",
    member: "Member #MC-1305",
    amount: "৳20,000",
    term: "12 months",
    progress: 8,
    status: "Review",
  },
] as const;

export const DEMO_BORROWERS = [
  {
    id: "MC-1042",
    branch: "Dhaka Central",
    loans: 2,
    outstanding: "৳10,800",
    status: "Active",
  },
  {
    id: "MC-1187",
    branch: "Mirpur",
    loans: 1,
    outstanding: "৳35,100",
    status: "Active",
  },
  {
    id: "MC-0964",
    branch: "Dhaka Central",
    loans: 3,
    outstanding: "৳0",
    status: "Completed",
  },
  {
    id: "MC-1305",
    branch: "Uttara",
    loans: 1,
    outstanding: "৳18,400",
    status: "Active",
  },
] as const;

export const DEMO_BRANCHES = [
  { name: "Dhaka Central", collected: "৳742,000", target: 86 },
  { name: "Mirpur", collected: "৳568,400", target: 74 },
  { name: "Uttara", collected: "৳626,000", target: 81 },
] as const;
