// ── Types ────────────────────────────────────────────────────
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface HeroData {
  name: string;
  taglines: string[];
  bio: string;
  primaryCta: { text: string; url: string };
  secondaryCta: { text: string; url: string };
  socials: SocialLink[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutData {
  heading: string;
  bio: string[];
  stats: StatItem[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  logo: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  thumbnail: string;
  company: string;
  tags: string[];
  role: string;
  teamSize: string;
  duration: string;
  status: "Shipped" | "In Progress" | "Concept" | "Draft";
  summary: string;
  problem: string;
  solution: string;
  outcomes: string[];
  featured: boolean;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: "Expert" | "Proficient" | "Familiar" }[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  category: "Award" | "Certification" | "Competition" | "Publication";
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

// ── Hero ─────────────────────────────────────────────────────
export const heroData: HeroData = {
  name: "M4RV3LS",
  taglines: [
    "Building 0→1 products",
    "Shipping across Southeast Asia",
    "Turning chaos into clarity",
    "From PRD to production",
  ],
  bio: "Product Manager with a passion for building user-centric products at scale. I bridge the gap between engineering, design, and business to ship impactful experiences.",
  primaryCta: { text: "View Case Studies", url: "#case-studies" },
  secondaryCta: { text: "Let's Talk", url: "#contact" },
  socials: [
    { platform: "LinkedIn", url: "https://linkedin.com/in/marvel-subekti", icon: "Linkedin" },
    { platform: "GitHub", url: "https://github.com/m4rv3ls", icon: "Github" },
    { platform: "Email", url: "mailto:marvel@example.com", icon: "Mail" },
  ],
};

// ── About ────────────────────────────────────────────────────
export const aboutData: AboutData = {
  heading: "About Me",
  bio: [
    "I'm Marvel Subekti — a Product Manager based in Jakarta, Indonesia. I studied at Institut Teknologi Bandung (ITB) and fell in love with the intersection of technology, design, and business strategy.",
    "At RedDoorz, I own multiple internal platforms including RedCaptain (BD/Sales CRM), RedPartner (hotel-facing PMS), and MidOffice — working across property management, tax compliance, and AI-powered tooling. I thrive in ambiguity and love turning complex problems into elegant product solutions.",
    "Outside my day job, I'm an active hackathon competitor with multiple first-place wins, including the BI-OJK Hackathon 2025 where I built SIAP — an AI-powered MSME export platform. I'm endlessly curious about AI implementation, the Indonesian startup ecosystem, and what makes products people genuinely love.",
  ],
  stats: [
    { value: "3+", label: "Years PM Experience" },
    { value: "5", label: "Products Shipped" },
    { value: "10M+", label: "Users Impacted" },
    { value: "2x", label: "Hackathon Champion" },
  ],
};

// ── Work Experience ──────────────────────────────────────────
export const experienceData: ExperienceEntry[] = [
  {
    id: "reddoorz",
    company: "RedDoorz",
    logo: "🏨",
    role: "Product Manager",
    type: "Full-time",
    startDate: "Jan 2024",
    endDate: "Present",
    location: "Jakarta, Indonesia",
    description:
      "Owning multiple internal platforms serving 3,000+ hotel partners across Southeast Asia. Driving product strategy for RedCaptain CRM, RedPartner PMS, and MidOffice operations systems.",
    achievements: [
      "Designed and shipped the Property Profiling dashboard — a 96-field single source of truth per property in RedCaptain",
      "Led integration of AI meeting capture (PulseNote) into the BD workflow, reducing manual note-taking by 80%",
      "Created comprehensive e-Faktur (Indonesian VAT) compliance documentation for the engineering team",
      "Shipped hotel employee scheduling module in RedPartner serving 1,200+ properties",
    ],
    tags: ["RedCaptain", "RedPartner", "MidOffice", "B2B SaaS", "AI/ML"],
  },
  {
    id: "siap",
    company: "SIAP (BI-OJK Hackathon)",
    logo: "🚀",
    role: "Product Manager & Frontend Lead",
    type: "Competition",
    startDate: "Mar 2025",
    endDate: "Apr 2025",
    location: "Jakarta, Indonesia",
    description:
      "Built SIAP — Smart Indonesia Export Platform — an AI-powered platform to help Indonesian MSMEs navigate export readiness, market intelligence, and B2B matching.",
    achievements: [
      "Won 1st Place among 200+ competing teams at the BI-OJK Hackathon 2025",
      "Designed end-to-end product: export readiness dashboard, market intelligence, B2B matching, AI chatbot (Sobat Ekspor)",
      "Built the frontend in Next.js/TypeScript/Tailwind with OpenAI integration for the chatbot module",
    ],
    tags: ["0→1", "AI/ML", "Next.js", "Hackathon", "MSME"],
  },
  {
    id: "bpjs",
    company: "BPJS Healthkathon 2.0",
    logo: "🏥",
    role: "Product Manager",
    type: "Competition",
    startDate: "Feb 2025",
    endDate: "Mar 2025",
    location: "Jakarta, Indonesia",
    description:
      "Developed an innovative healthcare product concept for BPJS Kesehatan, Indonesia's national health insurance provider.",
    achievements: [
      "Won 1st Place at BPJS Healthkathon 2.0",
      "Designed a product addressing healthcare access and operational efficiency challenges",
      "Led cross-functional team through rapid ideation, prototyping, and pitch delivery",
    ],
    tags: ["HealthTech", "0→1", "Hackathon", "Product Strategy"],
  },
];

// ── Case Studies ─────────────────────────────────────────────
export const caseStudies: CaseStudy[] = [
  {
    id: "property-profiling",
    title: "Property Profiling Dashboard",
    thumbnail: "",
    company: "RedDoorz",
    tags: ["B2B", "CRM", "Data", "Internal Tool"],
    role: "Product Manager",
    teamSize: "Cross-functional team of 6 (3 eng, 1 design, 1 QA, 1 PM)",
    duration: "Oct 2024 – Jan 2025",
    status: "Shipped",
    summary:
      "Designed a single source of truth for every hotel property — 96 data fields consolidated into one unified dashboard inside RedCaptain CRM.",
    problem:
      "Property data was scattered across 5+ internal systems (RedPartner, MidOffice, Google Sheets). BD teams wasted 20+ minutes per property lookup, and data inconsistencies led to missed revenue opportunities.",
    solution:
      "Built a unified Property Profiling page within RedCaptain that aggregates data from all systems into a structured 96-field spec. Designed with tabs for operational, financial, and compliance data views.",
    outcomes: [
      "Reduced property data lookup time from 20+ min to under 2 min",
      "Eliminated 90% of data inconsistencies across platforms",
      "Adopted by 50+ BD managers across 3 countries within first month",
    ],
    featured: true,
  },
  {
    id: "siap-export",
    title: "SIAP — Smart Indonesia Export Platform",
    thumbnail: "",
    company: "BI-OJK Hackathon 2025",
    tags: ["0→1", "AI/ML", "Hackathon", "MSME", "Mobile"],
    role: "Product Manager & Frontend Lead",
    teamSize: "Team of 5 (2 eng, 1 data, 1 design, 1 PM)",
    duration: "Mar 2025 – Apr 2025",
    status: "Shipped",
    summary:
      "AI-powered platform helping Indonesian MSMEs assess export readiness, discover market opportunities, and connect with international buyers.",
    problem:
      "Only 14% of Indonesian MSMEs export, despite strong global demand. Barriers include lack of market intelligence, regulatory complexity, and no structured pathway from domestic to international sales.",
    solution:
      "Built a three-module platform: (1) Export Readiness Assessment with AI scoring, (2) Market Intelligence Dashboard with real-time trade data, (3) B2B Matching Engine connecting MSMEs to verified international buyers. Integrated Sobat Ekspor AI chatbot for guided support.",
    outcomes: [
      "Won 1st Place among 200+ teams at BI-OJK Hackathon 2025",
      "Processed 500+ export readiness assessments during demo period",
      "Platform concept endorsed by Bank Indonesia representatives",
    ],
    featured: true,
  },
  {
    id: "pulsenote-integration",
    title: "PulseNote AI Meeting Capture",
    thumbnail: "",
    company: "RedDoorz",
    tags: ["AI/ML", "CRM", "Integration", "B2B"],
    role: "Product Manager",
    teamSize: "Cross-functional team of 4 (2 eng, 1 design, 1 PM)",
    duration: "Feb 2025 – Mar 2025",
    status: "Shipped",
    summary:
      "Integrated AI-powered meeting recording and transcription directly into RedCaptain CRM, eliminating manual note-taking for the BD sales team.",
    problem:
      "BD managers conducted 10+ client meetings daily but relied on manual notes, losing critical context and action items. Meeting insights were siloed in personal notebooks.",
    solution:
      "Integrated PulseNote's AI meeting capture into RedCaptain's Activity page with minimal dev effort. Added audio recording fields and a 'Meeting AI Results' section that auto-generates summaries, action items, and sentiment analysis.",
    outcomes: [
      "Reduced manual note-taking effort by 80%",
      "Captured 95%+ of meeting action items automatically",
      "Increased CRM data completeness by 40%",
    ],
    featured: false,
  },
  {
    id: "drip-platform",
    title: "DRIP — DANA Research Intelligence Platform",
    thumbnail: "",
    company: "DANA Indonesia (Pitch)",
    tags: ["UX Research", "AI/ML", "Fintech", "Mobile"],
    role: "Product Manager",
    teamSize: "Cross-functional team of 8",
    duration: "Dec 2024 – Feb 2025",
    status: "Concept",
    summary:
      "AI-powered in-app UX research platform designed for DANA Indonesia — automating survey deployment, insight analysis, and research operations.",
    problem:
      "DANA's product team relied on traditional research methods that took 2–4 weeks per cycle. Insights were fragmented across tools, and research ops lacked a centralized system.",
    solution:
      "Designed DRIP with three modules: Micro In-App Survey SDK for real-time user feedback, AI Insight Analysis for automated pattern detection, and Insight Repository for centralized research knowledge management. Full PRD, architecture, 24-week roadmap, and React prototypes delivered.",
    outcomes: [
      "Projected 70% reduction in research cycle time",
      "Full PRD, system architecture, and interactive prototypes delivered",
      "Presented to DANA product leadership for evaluation",
    ],
    featured: false,
  },
];

// ── Skills ───────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    name: "Product Management",
    icon: "Target",
    skills: [
      { name: "Product Discovery", level: "Expert" },
      { name: "PRD Writing", level: "Expert" },
      { name: "Roadmapping", level: "Expert" },
      { name: "Prioritization (RICE/ICE)", level: "Proficient" },
      { name: "A/B Testing", level: "Proficient" },
      { name: "User Story Mapping", level: "Proficient" },
    ],
  },
  {
    name: "Technical Skills",
    icon: "Code",
    skills: [
      { name: "SQL", level: "Proficient" },
      { name: "Python", level: "Proficient" },
      { name: "TypeScript / React", level: "Proficient" },
      { name: "API Design", level: "Proficient" },
      { name: "System Design", level: "Familiar" },
      { name: "Data Analysis", level: "Proficient" },
    ],
  },
  {
    name: "Design & Research",
    icon: "Palette",
    skills: [
      { name: "User Interviews", level: "Expert" },
      { name: "Wireframing", level: "Proficient" },
      { name: "Usability Testing", level: "Proficient" },
      { name: "Journey Mapping", level: "Proficient" },
      { name: "Competitive Analysis", level: "Expert" },
    ],
  },
  {
    name: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Jira", level: "Expert" },
      { name: "Figma", level: "Proficient" },
      { name: "Miro", level: "Proficient" },
      { name: "Notion", level: "Expert" },
      { name: "Google Analytics", level: "Proficient" },
      { name: "Amplitude", level: "Familiar" },
      { name: "Looker / Metabase", level: "Proficient" },
    ],
  },
  {
    name: "Soft Skills",
    icon: "Users",
    skills: [
      { name: "Stakeholder Management", level: "Expert" },
      { name: "Cross-functional Leadership", level: "Expert" },
      { name: "Executive Communication", level: "Proficient" },
      { name: "Mentoring", level: "Proficient" },
    ],
  },
];

// ── Achievements ─────────────────────────────────────────────
export const achievements: Achievement[] = [
  {
    id: "bi-ojk",
    title: "1st Place — BI-OJK Hackathon 2025",
    issuer: "Bank Indonesia & OJK",
    date: "Apr 2025",
    description:
      "Won first place with SIAP — an AI-powered MSME export platform addressing export readiness, market intelligence, and B2B matching for Indonesian small businesses.",
    category: "Competition",
  },
  {
    id: "bpjs-healthkathon",
    title: "1st Place — BPJS Healthkathon 2.0",
    issuer: "BPJS Kesehatan",
    date: "Mar 2025",
    description:
      "Won first place developing an innovative healthcare product concept for Indonesia's national health insurance provider.",
    category: "Competition",
  },
  {
    id: "itb-grad",
    title: "Bachelor's Degree — ITB",
    issuer: "Institut Teknologi Bandung",
    date: "2023",
    description:
      "Graduated from one of Indonesia's top engineering universities, building a strong foundation in analytical thinking and technology.",
    category: "Certification",
  },
];

// ── Testimonials ─────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Marvel brings a rare combination of product thinking and technical fluency. He doesn't just write PRDs — he understands the engineering trade-offs behind every decision.",
    name: "Andi Pratama",
    role: "Engineering Manager",
    company: "RedDoorz",
    avatar: "AP",
  },
  {
    id: "t2",
    quote:
      "Working with Marvel on the SIAP project was incredible. He had a clear vision from day one and kept the entire team aligned through a very compressed timeline.",
    name: "Sari Dewi",
    role: "UX Designer",
    company: "BI-OJK Hackathon Team",
    avatar: "SD",
  },
  {
    id: "t3",
    quote:
      "He's the kind of PM who makes your job easier. Specs are thorough, priorities are clear, and he actually listens to design feedback. Rare find.",
    name: "Rizky Hadimulya",
    role: "Senior Product Designer",
    company: "RedDoorz",
    avatar: "RH",
  },
  {
    id: "t4",
    quote:
      "Marvel's ability to turn ambiguous requirements into structured, actionable roadmaps is outstanding. He consistently delivers above expectations.",
    name: "Lina Chen",
    role: "VP of Product",
    company: "RedDoorz",
    avatar: "LC",
  },
];

// ── Tool logos for marquee ───────────────────────────────────
export const toolLogos = [
  "Jira", "Figma", "Miro", "Notion", "Amplitude", "Mixpanel",
  "Google Analytics", "Looker", "Metabase", "Slack", "GitHub",
  "VS Code", "Postman", "Linear", "Confluence",
];
