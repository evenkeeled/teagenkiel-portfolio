// Source of truth: ~/Documents/Job docs/Teagen_Kiel_Resume_Master
// One entry per company Pane, newest first.

export type Metric = { figure: string; label: string };

export type Experience = {
  company: string;
  role: string;
  dates: string;
  location: string;
  thesis: string;
  metrics: Metric[];
};

export const hero = {
  name: "Teagen Kiel",
  title: "Product-focused software engineer.",
  story:
    "I sit with the people who'll use what I build — leasing agents, IT teams, hospital ops — and turn what I hear into software that ships.",
  facts: ["6+ years", "Startups to the Fortune 100", "New York"],
};

export const experience: Experience[] = [
  {
    company: "Flow",
    role: "Senior Software Engineer",
    dates: "Sep 2025 – May 2026",
    location: "New York, NY",
    thesis:
      "Built Lighthouse, Flow's tenant application portal, alongside the leasing agents and operators who use it every day.",
    metrics: [
      { figure: "500+", label: "lease applications a month on Lighthouse" },
      { figure: "~60%", label: "fewer support-channel incidents" },
      { figure: "4 / 4", label: "rewrite milestones delivered on time" },
    ],
  },
  {
    company: "Atomic Object",
    role: "Software Developer & Consultant",
    dates: "Mar 2022 – Sep 2025",
    location: "Chicago, IL",
    thesis:
      "Embedded with clients from startups to the Fortune 100 — running requirements workshops, demos, and builds.",
    metrics: [
      { figure: "66%", label: "less manual ticket triage with a RAG routing system" },
      { figure: "2 of 6", label: "client projects led as tech lead, each extended" },
      { figure: "7s → <150ms", label: "LCP on a CMS-driven marketing site" },
    ],
  },
  {
    company: "Flywire",
    role: "Implementation Engineer",
    dates: "Oct 2019 – Oct 2020",
    location: "Deerfield, IL",
    thesis:
      "Translated hospital-specific billing requirements into data mappings, pipelines, and a configurable onboarding platform.",
    metrics: [
      { figure: "20%", label: "faster hospital-client onboarding" },
    ],
  },
  {
    company: "WMBF Logistics",
    role: "Full Stack Developer & Consultant",
    dates: "Apr 2018 – Aug 2019",
    location: "Cedar Rapids, IA",
    thesis:
      "Partnered with company leadership to shape product direction through a full-stack IoT fleet-tracking proof-of-concept.",
    metrics: [
      { figure: "4 mo", label: "from blank page to working proof-of-concept" },
      { figure: "50%", label: "faster time-to-display for live GPS data" },
    ],
  },
];
