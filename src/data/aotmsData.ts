export interface ProductItem {
  number: string;
  id: string;
  name: string;
  shortName: string;
  category: "learning" | "automation" | "operations";
  categoryLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  highlightDetails: { title: string; detail: string }[];
  image: string;
  imageAlt: string;
  url: string;
  accentFrom: string;
  accentTo: string;
  industries: string[];
}

export interface WhyPillar {
  number: string;
  id: string;
  title: string;
  description: string;
  metric: string;
}

export interface SolutionIndustry {
  id: string;
  title: string;
  description: string;
  productIds: string[];
  accent: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface CustomServiceItem {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const COMPANY_INFO = {
  brandName: "AOTMS Global",
  legalName: "AOTMS Global Pvt. Ltd.",
  shortMark: "AOTMS",
  logoPath: "/brand/logo.png",
  iconPath: "/icon.png",
  email: "ameen@aotms.in",
  phone: "8019952233",
  phoneHref: "tel:8019952233",
  emailHref: "mailto:ameen@aotms.in",
  regionNote: "Vijayawada, Andhra Pradesh, India",
  copyrightYear: 2026,
  statusText: "All systems operational",
  metaDescription:
    "AOTMS Global builds business software for learning, sales, communication and operations — LMS, CRM, WhatsApp Automation, AI Calling, Auction and ERP solutions.",
};

export const HERO_DATA = {
  badge: "AOTMS Suite • 6 Products · Smart Automation · Integrated Solutions",
  headlineTop: "Power Your Business with",
  headlineAccent: "Smarter Digital Solutions",
  descriptionPrefix:
    "From intelligent automation to connected business management, AOTMS brings",
  descriptionHighlight: "LMS, CRM, WhatsApp AI, Voice Calling, Auction & ERP",
  descriptionSuffix:
    "together so your teams work smarter, connect faster, and scale effortlessly.",
  primaryCta: "Explore Our Products",
  secondaryCta: "Get a Live Demo",
  pillars: [
    "6 Integrated Products",
    "Smart AI Automation",
    "Real-Time Analytics",
    "Scalable Cloud Architecture",
  ],
};

export const WHY_AOTMS = {
  eyebrow: "Why AOTMS",
  title: "Technology That Moves Your Business Forward",
  description:
    "We combine intelligent technology, automation and practical business solutions to simplify the way businesses operate.",
  pillars: [
    {
      number: "01",
      id: "smart-technology",
      title: "Smart Technology",
      description:
        "Modern technology designed to solve real business challenges and improve everyday operations.",
      metric: "NEXT-GEN ARCHITECTURE",
    },
    {
      number: "02",
      id: "intelligent-automation",
      title: "Intelligent Automation",
      description:
        "Reduce repetitive manual work and simplify everyday workflows with intelligent automation.",
      metric: "AI-DRIVEN WORKFLOWS",
    },
    {
      number: "03",
      id: "connected-solutions",
      title: "Connected Solutions",
      description:
        "Bring essential business processes together through practical and connected software solutions.",
      metric: "UNIFIED ECOSYSTEM",
    },
    {
      number: "04",
      id: "built-for-growth",
      title: "Built for Growth",
      description:
        "Flexible and scalable solutions that adapt to changing business requirements.",
      metric: "ELASTIC SCALE",
    },
  ] satisfies WhyPillar[],
};

export const PRODUCTS: ProductItem[] = [
  {
    number: "01",
    id: "lms",
    name: "LMS",
    shortName: "LMS",
    category: "learning",
    categoryLabel: "Education & Training",
    tagline: "Smart Learning Management System",
    description:
      "Simplify learning and course management with a centralized platform for students, trainers, courses and assessments.",
    highlights: [
      "Course Management",
      "Student Management",
      "Trainer Management",
      "Learning Progress Tracking",
    ],
    highlightDetails: [
      {
        title: "Course Management",
        detail:
          "Structure curricula, modules, live class schedules, and digital learning catalogs in one centralized workspace.",
      },
      {
        title: "Student Management",
        detail:
          "Track enrollments, batch cohorts, attendance, assessments, and individual skill readiness seamlessly.",
      },
      {
        title: "Trainer Management",
        detail:
          "Coordinate faculty assignments, session timetables, evaluations, and instructional delivery.",
      },
      {
        title: "Learning Progress Tracking",
        detail:
          "Monitor completion milestones, exam performance, mock tests, and skill evaluations in real time.",
      },
    ],
    image: "/products/lms.jpg",
    imageAlt: "LMS preview — Academy of Tech Masters Smart Learning System",
    url: "https://lms.academyoftechmasters.com/",
    accentFrom: "#0052D4",
    accentTo: "#38BDF8",
    industries: ["Education & Training"],
  },
  {
    number: "02",
    id: "crm",
    name: "CRM",
    shortName: "CRM",
    category: "operations",
    categoryLabel: "Sales & Workforce",
    tagline: "Unified Pipeline & Operations CRM",
    description:
      "Manage leads, employees, customer interactions and business activities through one centralized platform.",
    highlights: [
      "Lead Management",
      "Employee Management",
      "Task Management",
      "Attendance and Performance Tracking",
    ],
    highlightDetails: [
      {
        title: "Lead Management",
        detail:
          "Capture, assign, nurture, and convert live pipeline leads with zero leakage across teams.",
      },
      {
        title: "Employee Management",
        detail:
          "Organize team roles, caller allocations, territories, and operational accountability from a single hub.",
      },
      {
        title: "Task Management",
        detail:
          "Streamline daily follow-ups, action items, reminders, and cross-team handoffs with clear ownership.",
      },
      {
        title: "Attendance and Performance Tracking",
        detail:
          "Review team activity logs, attendance consistency, and conversion performance metrics at a glance.",
      },
    ],
    image: "/products/crm.jpg",
    imageAlt: "CRM preview — Manage Your CRM Pipeline",
    url: "https://crm.aotms.com/",
    accentFrom: "#0066FF",
    accentTo: "#60A5FA",
    industries: [
      "Education & Training",
      "Small & Medium Businesses",
      "Sales & Marketing Teams",
      "Enterprises",
      "Service-Based Businesses",
    ],
  },
  {
    number: "03",
    id: "whatsapp-automation",
    name: "WhatsApp Automation",
    shortName: "WhatsApp Automation",
    category: "automation",
    categoryLabel: "AI & Messaging",
    tagline: "Managed WhatsApp Channel & AI Agent",
    description:
      "Automate customer communication, manage conversations and streamline follow-ups using intelligent WhatsApp automation.",
    highlights: [
      "Automated Messaging",
      "WhatsApp Chatbot",
      "AI Agent",
      "Customer Follow-ups",
    ],
    highlightDetails: [
      {
        title: "Automated Messaging",
        detail:
          "Deliver instant, reliable notifications, campaign broadcasts, and transactional updates at scale.",
      },
      {
        title: "WhatsApp Chatbot",
        detail:
          "Guide customer enquiries with structured conversational flows and instant self-service responses.",
      },
      {
        title: "AI Agent",
        detail:
          "Handle natural customer conversations intelligently with context-aware automated assistance.",
      },
      {
        title: "Customer Follow-ups",
        detail:
          "Never miss a warm enquiry with automated reminders, shared inbox routing, and timely re-engagement.",
      },
    ],
    image: "/products/whatsapp.jpg",
    imageAlt: "WhatsApp Automation preview — Managed WhatsApp Automation",
    url: "https://whatsapp.aotms.com/",
    accentFrom: "#FF5A1F",
    accentTo: "#FB923C",
    industries: [
      "Education & Training",
      "Small & Medium Businesses",
      "Sales & Marketing Teams",
      "Enterprises",
      "Service-Based Businesses",
    ],
  },
  {
    number: "04",
    id: "ai-calling",
    name: "AI Calling",
    shortName: "AI Calling",
    category: "automation",
    categoryLabel: "AI Voice Agents",
    tagline: "Autonomous Inbound & Outbound Voice AI",
    description:
      "Transform business communication with AI-powered calling that handles customer conversations, lead qualification and follow-ups.",
    highlights: [
      "Inbound and Outbound Calling",
      "AI Voice Conversations",
      "Lead Qualification",
      "Call Analytics and Reports",
    ],
    highlightDetails: [
      {
        title: "Inbound and Outbound Calling",
        detail:
          "Scale customer outreach and instant inbound support without bottlenecks or missed rings.",
      },
      {
        title: "AI Voice Conversations",
        detail:
          "Deploy natural, multilingual AI voice agents with smooth human handover whenever required.",
      },
      {
        title: "Lead Qualification",
        detail:
          "Automatically screen enquiries, capture intent, and route high-priority prospects straight to sales.",
      },
      {
        title: "Call Analytics and Reports",
        detail:
          "Inspect call outcomes, transcripts, response trends, and conversion performance in real time.",
      },
    ],
    image: "/products/ai-calling.png",
    imageAlt: "AI Calling preview — AI Automatic voice calling built for your business",
    url: "https://www.aotms.si/",
    accentFrom: "#0066FF",
    accentTo: "#FF5A1F",
    industries: [
      "Education & Training",
      "Small & Medium Businesses",
      "Sales & Marketing Teams",
      "Service-Based Businesses",
    ],
  },
  {
    number: "05",
    id: "auction-platform",
    name: "Auction",
    shortName: "Auction",
    category: "operations",
    categoryLabel: "Sports & Live Events",
    tagline: "Live Multi-Sport Player Auction Platform",
    description:
      "Run live player auctions with team management, transparent bidding and auction handling across different sports.",
    highlights: [
      "Player Auction Management",
      "Team Management",
      "Live Bidding",
      "Multi-Sport Auctions",
    ],
    highlightDetails: [
      {
        title: "Player Auction Management",
        detail:
          "Organize player rosters, base prices, categories, and auction order cleanly before and during live events.",
      },
      {
        title: "Team Management",
        detail:
          "Track franchise purses, remaining budgets, squad slots, and acquired player lists dynamically.",
      },
      {
        title: "Live Bidding",
        detail:
          "Power transparent, real-time bidding rooms built for high-energy live tournament auctions.",
      },
      {
        title: "Multi-Sport Auctions",
        detail:
          "Configure rules, tiers, and formats seamlessly across cricket and multiple competitive sports leagues.",
      },
    ],
    image: "/products/auction.jpg",
    imageAlt: "Auction preview — AOTMS Players Auction Live Cricket Arena",
    url: "https://auction.aotms.com/",
    accentFrom: "#FF5A1F",
    accentTo: "#38BDF8",
    industries: ["Sports Organizations"],
  },
  {
    number: "06",
    id: "erp-solutions",
    name: "ERP Solutions",
    shortName: "ERP",
    category: "operations",
    categoryLabel: "Enterprise Operations",
    tagline: "Connected Enterprise Resource Planning",
    description:
      "Bring business processes, inventory, finance and daily operations together in one connected ERP platform.",
    highlights: [
      "Business Process Management",
      "Inventory Management",
      "Finance Management",
      "Operational Management",
    ],
    highlightDetails: [
      {
        title: "Business Process Management",
        detail:
          "Unify core operational workflows across departments so approvals, orders, and records stay synchronized.",
      },
      {
        title: "Inventory Management",
        detail:
          "Maintain real-time stock visibility, procurement tracking, and multi-location fulfillment accuracy.",
      },
      {
        title: "Finance Management",
        detail:
          "Centralize billing, expenses, ledgers, and financial oversight for clear operational control.",
      },
      {
        title: "Operational Management",
        detail:
          "Coordinate daily execution, service delivery, and resource allocation through one reliable platform.",
      },
    ],
    image: "/products/erp.jpg",
    imageAlt: "ERP Solutions preview — Connected business and commerce platform",
    url: "https://www.biriyani-box.com/",
    accentFrom: "#F59E0B",
    accentTo: "#FF5A1F",
    industries: [
      "Small & Medium Businesses",
      "Enterprises",
      "Service-Based Businesses",
    ],
  },
];

export const CUSTOM_SERVICES: CustomServiceItem[] = [
  {
    id: "3d-website-designing",
    title: "3D Website Designing",
    description:
      "Interactive, futuristic web experiences engineered with modern 3D visuals, smooth motion choreography, and responsive performance.",
    capabilities: [
      "Interactive WebGL & 3D Product Visuals",
      "Scroll-Driven Storytelling & Motion",
      "Brand-Aligned UI/UX Architecture",
    ],
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots",
    description:
      "Intelligent conversational agents embedded across web and messaging channels to automate support, lead capture, and customer onboarding.",
    capabilities: [
      "Context-Aware Conversational AI",
      "Lead Capture & CRM Synchronization",
      "24/7 Automated Customer Engagement",
    ],
  },
];

export const SOLUTIONS_DATA = {
  eyebrow: "Solutions for every business",
  title: "Technology Solutions for Every Industry",
  description:
    "Whether you're managing an institution, growing a business or running a sports organization, AOTMS provides technology to simplify your operations.",
  industries: [
    {
      id: "education-training",
      title: "Education & Training",
      description:
        "Manage students, courses, learning activities and institutional operations through digital solutions.",
      productIds: ["lms", "crm", "ai-calling", "whatsapp-automation"],
      accent: "#38BDF8",
    },
    {
      id: "smb",
      title: "Small & Medium Businesses",
      description:
        "Simplify business processes, manage customers and streamline everyday business operations.",
      productIds: ["crm", "erp-solutions", "whatsapp-automation", "ai-calling"],
      accent: "#0066FF",
    },
    {
      id: "sales-marketing",
      title: "Sales & Marketing Teams",
      description:
        "Automate customer communication, manage leads, improve follow-ups and organize sales workflows.",
      productIds: ["crm", "ai-calling", "whatsapp-automation"],
      accent: "#FF5A1F",
    },
    {
      id: "sports",
      title: "Sports Organizations",
      description:
        "Manage player auctions, teams, bidding activities and sports auction operations.",
      productIds: ["auction-platform"],
      accent: "#FB923C",
    },
    {
      id: "enterprises",
      title: "Enterprises",
      description:
        "Connect essential business processes, organize resources and improve operational efficiency.",
      productIds: ["crm", "erp-solutions", "whatsapp-automation"],
      accent: "#60A5FA",
    },
    {
      id: "service-businesses",
      title: "Service-Based Businesses",
      description:
        "Organize customer interactions, manage enquiries and simplify service operations.",
      productIds: ["crm", "ai-calling", "whatsapp-automation", "erp-solutions"],
      accent: "#38BDF8",
    },
  ] satisfies SolutionIndustry[],
};

export const FEATURES_DATA = {
  eyebrow: "Features & Benefits",
  title: "Everything Your Business Needs to Work Smarter",
  description:
    "Powerful capabilities designed to simplify workflows, improve productivity and create better business experiences.",
  items: [
    {
      id: "workflow-automation",
      title: "Workflow Automation",
      description:
        "Reduce repetitive tasks and simplify everyday business processes through intelligent automation.",
      tag: "AUTOMATION",
    },
    {
      id: "centralized-management",
      title: "Centralized Management",
      description:
        "Manage essential business activities through organized and connected software platforms.",
      tag: "COMMAND",
    },
    {
      id: "real-time-insights",
      title: "Real-Time Insights",
      description:
        "Access useful information and reports to understand business activities and performance.",
      tag: "TELEMETRY",
    },
    {
      id: "improved-productivity",
      title: "Improved Productivity",
      description:
        "Help teams save time, reduce manual effort and focus on important business activities.",
      tag: "VELOCITY",
    },
    {
      id: "better-customer-engagement",
      title: "Better Customer Engagement",
      description:
        "Create smoother and more consistent customer interactions through digital communication solutions.",
      tag: "EXPERIENCE",
    },
    {
      id: "scalable-technology",
      title: "Scalable Technology",
      description:
        "Adapt your technology solutions as your business requirements and operations evolve.",
      tag: "SCALE",
    },
  ] satisfies FeatureItem[],
};

export const CONTACT_DATA = {
  eyebrow: "Contact",
  title: "Let's Talk About Your Business",
  description:
    "Tell us what you'd like to simplify and we'll show you the AOTMS products that fit.",
  bullets: [
    "A walkthrough of the products that fit your work.",
    "Clear answers on setup and everyday use.",
    "Next steps shaped around your team.",
  ],
  interestOptions: [
    ...PRODUCTS.map((p) => ({ value: p.id, label: p.shortName })),
    { value: "3d-website-designing", label: "3D Website Designing" },
    { value: "ai-chatbots", label: "AI Chatbots" },
    { value: "other", label: "Other (Enter manually)" },
    { value: "not-sure", label: "Not sure yet" },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: PRODUCTS.map((p) => ({
      label: p.shortName,
      to: `/products/${p.id}`,
      externalUrl: p.url,
    })),
  },
  {
    title: "Solutions",
    links: [
      { label: "Education & Training", to: "/solutions#education-training" },
      { label: "Small & Medium Business", to: "/solutions#smb" },
      { label: "Sales & Marketing", to: "/solutions#sales-marketing" },
      { label: "Sports Organizations", to: "/solutions#sports" },
      { label: "Enterprises", to: "/solutions#enterprises" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Why AOTMS", to: "/about" },
      { label: "Features & Benefits", to: "/#features" },
      { label: "Request a Demo", to: "/contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: COMPANY_INFO.email, href: COMPANY_INFO.emailHref },
      { label: COMPANY_INFO.phone, href: COMPANY_INFO.phoneHref },
      { label: "Book Walkthrough", to: "/contact" },
    ],
  },
];
