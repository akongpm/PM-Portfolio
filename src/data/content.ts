export const site = {
  name: "Abigail K.",
  role: "Product Manager",
  location: "Toronto, Ontario",
  tagline:
    "AI-native product builder for B2B SaaS -- uncovering user friction, shipping with rigor, and driving measurable GTM outcomes. Curious. Disciplined. Data-driven.",
  email: "abigail.kong95@gmail.com",
};

export const about = {
  headline: "About",
  bio: [
    "I am a product manager who thrives at the intersection of complex systems and human-centered design.",
    "My focus is building B2B SaaS products that reduce operational friction and unlock measurable outcomes.",
    "I bring a structured, collaborative approach to discovery, prioritization, and delivery across cross-functional teams.",
  ],
  experience: {
    title: "Experience",
    items: [
      {
        title: "Product Manager",
        company: "CMiC",
        dateRange: "YYYY–YYYY",
        detail: "Led product strategy for B2B SaaS workflows across ERP and CRM.",
      },
      {
        title: "Associate Product Manager",
        company: "CMiC",
        dateRange: "YYYY–YYYY",
        detail: "Supported discovery, roadmap planning, and cross-functional delivery.",
      },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        title: "Master of Management in Applied Sciences - Western University",
        year: "2019",
        detail:
          "Accelerated program with Ivey and DAN School coursework. Graduated with honours.",
      },
      {
        title: "Bachelor of Science - Western University",
        year: "2018",
        detail:
          "Specialized in Cell Biology and Medical Sciences. Graduated with honours and won a distinguished achievement undergraduate award in Calculus.",
      },
    ],
  },
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectLinks = {
  live?: string;
};

export type ProjectCaseStudy = {
  intro: string;
  problem: string;
  role: string[];
  outcomes: string[];
  mission?: string;
  values?: string[];
  valueToRunners?: string[];
  architecture?: string[];
  principles?: string[];
  constraints?: string[];
};

export type Project = {
  id?: string;
  title: string;
  summary?: string;
  problem?: string;
  role: string;
  actions: string[];
  impact: string;
  tags?: string[];
  href?: string;
  links?: ProjectLinks;
  screenshots?: ProjectScreenshot[];
  caseStudy?: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    id: "kilometre-club",
    title: "Kilometre Club",
    summary:
      "Personal project: a web app that lets runners plan accurate, runnable routes that hit a target distance with clear guidance and saved routes.",
    problem:
      "Runners need a fast way to design accurate, runnable routes that match a target distance, with clear instructions and the ability to save or revisit those routes.",
    role:
      "Product Manager (personal project) - defined the workflow, MVP scope, and UX quality bar.",
    actions: [
      "Shaped the core workflow: manual draw, distance accuracy, out-and-back, save/export.",
      "Set runner-first constraints: runnable areas only, trail preference, offline directions.",
      "Balanced speed and quality with a web-first MVP and lightweight auth.",
    ],
    impact: "Personal Project",
    tags: [
      "Next.js (App Router)",
      "TypeScript",
      "Google Maps JS API",
      "Google Routes API",
      "Supabase + PostGIS",
      "Vercel",
      "OSM Overpass",
    ],
    href: "/projects/kilometre-club",
    links: {
      live: "https://kilometreclub.vercel.app/",
    },
    screenshots: [
      {
        src: "https://image.thum.io/get/width/1400/https://kilometreclub.vercel.app/",
        alt: "Kilometre Club app overview with route planning map.",
        caption: "Route planning overview with distance-first workflow.",
      },
      {
        src: "https://image.thum.io/get/width/1400/crop/https://kilometreclub.vercel.app/",
        alt: "Kilometre Club interface showing map details and controls.",
        caption: "Focused view of the map, controls, and instruction layout.",
      },
    ],
    caseStudy: {
      intro:
        "Kilometre Club helps runners plan safe, runnable routes that precisely match a target distance with minimal friction.",
      problem:
        "Runners want to plan safe, runnable routes that precisely match a target distance and can be followed confidently on the street. Current tools are too general, too complex, or built for cyclists and drivers. Kilometre Club solves this with fast, accurate route creation, trail preference, clear instructions, and easy saving/sharing.",
      role: [
        "Defined the core workflow: manual draw, distance accuracy, out-and-back, save/export.",
        "Set user constraints: runnable areas only, trail preference, offline directions.",
        "Prioritized MVP scope: web-first, simple auth, no mobile app yet.",
        "Directed UX decisions: light/dark mode, sidebar sections, route preview behavior, instruction clarity.",
        "Acted as the quality bar: flagged distance errors, out-and-back logic, instruction clarity.",
      ],
      outcomes: [
        "Users can plan a route in minutes that matches their target distance.",
        "Routes are runnable and easy to follow with clear turn-by-turn guidance.",
        "Saved routes are reusable and shareable.",
        "The experience feels lightweight but powerful with minimal steps.",
      ],
      mission: "Make it effortless for any runner to plan a high-quality route with confidence.",
      values: [
        "Clarity over complexity.",
        "Accuracy over flair.",
        "Accessibility for casual joggers and elite athletes.",
      ],
      valueToRunners: [
        "Casual runners: quick planning, easy distance targeting, clear directions.",
        "Serious athletes: precision, repeatable routes, elevation data, structured planning.",
        "Trail runners: trails-first toggle surfaces runnable paths.",
      ],
      architecture: [
        "Next.js (App Router) + TypeScript for a unified UI/API codebase and correctness with map data.",
        "Google Maps JavaScript API for best-in-class map rendering and interaction.",
        "Google Routes API for walking route generation and turn-by-turn steps.",
        "Supabase (Postgres + Auth + PostGIS) for auth and geospatial storage.",
        "Vercel for fast deploys, global edge delivery, and low-ops MVP iteration.",
        "OSM Overpass overlay to bias routes toward runnable trails.",
      ],
      principles: [
        "Separation of concerns across UI state, routing logic, persistence, and integrations.",
        "Progressive enhancement: manual routes work without route generation.",
        "Small, auditable steps: manual draw to save/export to suggested routes.",
        "User-controlled workflows: manual and suggested routes are explicit.",
        "Performance and cost awareness: proxy APIs, trail caching, sampled previews.",
      ],
      constraints: [
        "Google Maps APIs are billable and quota-bound; walking data can be imperfect.",
        "Routes API output is complex and variable; turn parsing needs care.",
        "OSM Overpass is rate-limited and trail data is community-maintained.",
        "Next.js SSR can cause hydration mismatches with client-only values.",
        "Supabase Auth requires careful env setup and error handling.",
      ],
    },
  },
  {
    title: "Project Beta (Placeholder)",
    summary:
      "Describe the workflow bottleneck or opportunity this project addressed.",
    role: "Role + scope of ownership (placeholder).",
    actions: [
      "Action 1: roadmap alignment and prioritization.",
      "Action 2: iterative delivery with design + engineering.",
      "Action 3: adoption plan and success measurement.",
    ],
    impact: "Impact metric (placeholder).",
  },
  {
    title: "Project Gamma (Coming Soon)",
    summary: "Short teaser of the problem area and intended impact.",
    role: "Role + scope (placeholder).",
    actions: [
      "Action 1: discovery and synthesis.",
      "Action 2: solution validation.",
      "Action 3: rollout and learning.",
    ],
    impact: "Impact metric (placeholder).",
  },
];

export const tools = {
  headline: "Tools & Processes",
  categories: [
    {
      title: "Frontend",
      items: [
        { name: "React", iconId: "react" },
        { name: "TypeScript", iconId: "typescript" },
        { name: "Figma", iconId: "figma" },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Node.js", iconId: "node" },
        { name: "REST APIs", iconId: "api" },
        { name: "Postman", iconId: "postman" },
      ],
    },
    {
      title: "Databases",
      items: [
        { name: "SQL", iconId: "sql" },
        { name: "PostgreSQL", iconId: "postgres" },
        { name: "BigQuery", iconId: "bigquery" },
      ],
    },
    {
      title: "Product",
      items: [
        { name: "Jira", iconId: "jira" },
        { name: "Confluence", iconId: "confluence" },
        { name: "Miro", iconId: "miro" },
        { name: "Looker", iconId: "looker" },
      ],
    },
  ],
  process: ["Discovery", "Define", "Validate", "Build", "Measure"],
  principles: [
    "Clarity before velocity.",
    "Evidence over assumption.",
    "Outcomes over outputs.",
  ],
};

export const achievements = [
  {
    title: "Achievement (Placeholder)",
    metric: "Metric or scope (placeholder)",
    context: "Brief description of the result and why it mattered.",
  },
  {
    title: "Achievement (Placeholder)",
    metric: "Metric or scope (placeholder)",
    context: "Brief description of the result and why it mattered.",
  },
  {
    title: "Achievement (Placeholder)",
    metric: "Metric or scope (placeholder)",
    context: "Brief description of the result and why it mattered.",
  },
  {
    title: "Achievement (Placeholder)",
    metric: "Metric or scope (placeholder)",
    context: "Brief description of the result and why it mattered.",
  },
];

export const feedback = {
  headline: "Customer Feedback",
  items: [
    {
      quote:
        "Abigail brought clarity to a complex workflow and made it easier for our teams to deliver on time.",
      name: "Customer Name",
      role: "Operations Lead",
      company: "Company",
    },
    {
      quote:
        "Her approach to discovery and stakeholder alignment kept the product focused on real outcomes.",
      name: "Customer Name",
      role: "Director of Product",
      company: "Company",
    },
    {
      quote:
        "She consistently translated feedback into actionable improvements that customers felt immediately.",
      name: "Customer Name",
      role: "VP, Technology",
      company: "Company",
    },
  ],
};

export const media = {
  headline: "Bookshelf & Podcasts",
  books: {
    recommendations: [
      {
        title: "Book Title (Placeholder)",
        author: "Author Name",
        note: "Why it matters for product thinking.",
      },
      {
        title: "Book Title (Placeholder)",
        author: "Author Name",
        note: "A short note about the takeaway.",
      },
      {
        title: "Book Title (Placeholder)",
        author: "Author Name",
        note: "A short note about the takeaway.",
      },
    ],
    current: ["Current Read (Placeholder)", "Current Read (Placeholder)"],
  },
  podcasts: {
    recommendations: [
      {
        title: "Podcast Title (Placeholder)",
        host: "Host Name",
        note: "Why it is worth a listen.",
      },
      {
        title: "Podcast Title (Placeholder)",
        host: "Host Name",
        note: "A short note about the focus.",
      },
      {
        title: "Podcast Title (Placeholder)",
        host: "Host Name",
        note: "A short note about the focus.",
      },
    ],
    current: ["Currently Listening (Placeholder)", "Currently Listening (Placeholder)"],
  },
};

export const letsChat = {
  headline: "Let's Chat",
  body:
    "If you're curious about product strategy, AI workflows, or just want to swap notes over coffee, I'd love to connect.",
  topics: ["Coffee chat", "Product strategy", "AI + workflow automation", "Tech trends"],
  ctaText: "Say hello",
  ctaHref: "mailto:abigail.kong95@gmail.com",
};

export const contact = {
  headline: "Contact",
  cta: "Let's talk about product outcomes.",
  button: "Contact me",
};
