/**
 * All site copy lives here. Edit this file to update the portfolio —
 * no component changes needed for text, tags, dates or links.
 */

export type ProjectTone =
  | "teal"
  | "indigo"
  | "sky"
  | "sage"
  | "sand"
  | "plum";

export type ProjectMotif = "map" | "crowd" | "lens" | "doc" | "play" | "med";

export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  year: string;
  tags: string[];
  tone: ProjectTone;
  monogram: string;
  motif: ProjectMotif;
  problem: string;
  built: string[];
  tech: string[];
  outcome: string;
  /** Headline figures shown as animated stat chips on the card and in the case study. */
  metrics: { value: number; suffix?: string; prefix?: string; label: string }[];
  /** TODO: paste the GitHub repository URL. Leave "" to hide the link. */
  githubUrl: string;
  /** TODO: paste the live demo URL. Leave "" to hide the link. */
  liveUrl: string;
  /** TODO: add a screenshot to /public and use its filename, e.g. "civiclens.png". */
  screenshot: string;
};

export const site = {
  name: "Nithya Shree S",
  /** Role-neutral: this line travels with every job application. */
  role: "Software · AI · Data",
  title: "Nithya Shree S — Software Developer · AI, Data & Web",
  description:
    "Portfolio of Nithya Shree S — a developer and BCA student at CHRIST (Deemed to be University), Bengaluru, who builds across web, mobile, computer vision and data.",
  tagline:
    "Building across web, mobile, computer vision and data — wherever the problem points.",
  intro: "BCA student at CHRIST (Deemed to be University), Bengaluru.",
  batch: "Batch 2024–27",
  location: "Bengaluru, Karnataka",
  status: "Open to internships",
  email: "nithyasuresh237@gmail.com",
  linkedin: "https://www.linkedin.com/in/nithya-shree-118a08316/",
  resumeUrl: "resume.pdf",
  eyebrow: "Portfolio — 2026",
};

export const navigation = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const sections = {
  about: {
    index: "01",
    title: "About",
    note: "the short version",
  },
  work: {
    index: "02",
    title: "Selected Work",
    note: "things I actually shipped",
  },
  experience: {
    index: "03",
    title: "Experience",
    note: "where I learned it",
  },
  skills: {
    index: "04",
    title: "Skills",
    note: "tools I reach for",
  },
  certifications: {
    index: "05",
    title: "Certifications & Learning",
    note: "still collecting",
  },
  beyond: {
    index: "06",
    title: "Beyond Code",
    note: "off the keyboard",
  },
  education: {
    index: "07",
    title: "Education",
    note: "the formal bit",
  },
};

export const hero = {
  /**
   * The opening sentence, split into three voices so the hero can set one
   * thought in three typefaces: plain, handwritten-script, and highlighted.
   * Kept role-neutral so the same line travels with every application.
   */
  sentence: {
    lead: "I'm Nithya — I",
    script: "build",
    marked: "working software",
    tail: "across web, mobile, computer vision and data.",
  },
  /** Printed like a shell prompt, under the sentence. */
  command: "whoami — BCA at CHRIST, Bengaluru · engineering, applied AI, data",
  /** Three short phrases that widen the frame beyond one job title. */
  disciplines: ["Engineering", "Applied AI", "Data & GIS"],
  primaryCta: "View work",
  secondaryCta: "Download résumé",
};

export const marqueeItems = [
  "Python",
  "YOLOv8",
  "React.js",
  "Flutter",
  "FastAPI",
  "OpenCV",
  "MongoDB",
  "Docker",
  "SQL",
  "PostGIS",
  "Tailwind CSS",
  "AWS",
  "Redis",
  "Git",
];

export const about = {
  lead: "I'm a developer who moves between frontend, backend, mobile and machine learning — usually all four on the same project.",
  body: "I've shipped a travel site for a real client, built computer-vision pipelines that read CCTV footage, mapped a city's civic data in PostGIS, and put an NLP model behind a citizen-facing app. The common thread is that each one had to survive contact with real users.",
  close:
    "I like problems where the answer isn't obvious yet — and teams that care about the part after it works.",
  factsLabel: "Quick facts",
  facts: [
    "Bengaluru",
    "Web · Mobile · AI",
    "English (C1)",
    "Kannada / Telugu / Hindi",
    "Kho Kho player",
  ],
};

export const projects: Project[] = [
  {
    slug: "civicmap",
    number: "01",
    title: "CivicMap",
    subtitle: "GIS Facility & Crowd Operations Platform",
    summary:
      "A GIS operations console that maps civic facilities as real spatial geometry, with live crowd density streamed from a computer-vision pipeline.",
    year: "Nov 2026",
    tags: ["React", "FastAPI", "PostGIS", "YOLO", "Leaflet", "WebSockets"],
    tone: "teal",
    monogram: "Cm",
    motif: "map",
    problem:
      "Civic facilities are usually stored as plain coordinates on a map. That makes simple questions — where is the nearest facility, how far is the walk — surprisingly hard to answer, and nobody can see how crowded a place actually is right now.",
    built: [
      "Modelled civic facilities, walkways and parking areas as real spatial geometry in PostgreSQL + PostGIS, so nearest-facility and walking-distance queries run efficiently at the database level.",
      "Built a computer-vision pipeline with OpenCV and YOLO that turns live camera and recorded video feeds into crowd-density levels, streamed to dashboards over WebSockets.",
      "Designed the data model around source provenance — drone imagery, field survey or existing GIS data — with a verification status, so the system can report how much of its own information is confirmed.",
      "Interactive Leaflet map on OpenStreetMap, with an RTSP-backed ingest path for camera feeds.",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "OpenCV",
      "YOLO",
      "PostgreSQL",
      "PostGIS",
      "Leaflet",
      "OpenStreetMap",
      "WebSockets",
      "RTSP",
    ],
    outcome:
      "Spatial queries that plain coordinates can't answer — nearest facility, walking distance — now resolve at the database level, while live crowd levels stream straight onto the map.",
    metrics: [
      { value: 3, label: "Data sources tracked" },
      { value: 100, suffix: "%", label: "Provable provenance" },
      { value: 12, suffix: " tools", label: "Full stack" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
  {
    slug: "crowd-analytics",
    number: "02",
    title: "Crowd Density & Bottleneck Analytics",
    subtitle: "Real-time crowd monitoring from CCTV",
    summary:
      "Detects and tracks individuals in CCTV footage, measures dwell time and speed, and flags bottlenecks before they become problems.",
    year: "Aug 2026",
    tags: ["Python", "YOLOv8", "ByteTrack", "FastAPI", "Chart.js"],
    tone: "indigo",
    monogram: "Cd",
    motif: "crowd",
    problem:
      "Overcrowding and bottlenecks are usually spotted by a human watching a monitor — after the crush has already formed. The goal was to let the footage itself raise the alert.",
    built: [
      "Detection and tracking of individuals in CCTV footage using YOLOv8 with ByteTrack.",
      "Polygon-based zone monitoring to compute crowd density and occupancy, and identify overcrowded areas.",
      "Analytics for individual dwell time and movement speed, plus real-time crowd activity heatmaps.",
      "Automated bottleneck and overcapacity alerts using threshold detection with debouncing, so alerts fire once — not on every frame.",
      "A live dashboard with video streaming, WebSocket updates, crowd statistics and historical analytics.",
    ],
    tech: [
      "Python",
      "OpenCV",
      "YOLOv8",
      "ByteTrack",
      "FastAPI",
      "SQLite",
      "JavaScript",
      "Chart.js",
    ],
    outcome:
      "The system watches the footage so people don't have to — density, dwell time and movement become live stats, and bottlenecks trigger alerts before they escalate.",
    metrics: [
      { value: 2, label: "Detection models" },
      { value: 5, label: "Analytic signals" },
      { value: 1, suffix: " frame", label: "Debounced alerts" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
  {
    slug: "civiclens-ai",
    number: "03",
    title: "CivicLens AI",
    subtitle: "AI-powered civic complaint platform",
    summary:
      "An AI-powered civic complaint platform that classifies and prioritises issues for citizens and authorities.",
    year: "Oct 2026",
    tags: ["Python", "FastAPI", "Flutter", "MongoDB", "Docker", "Redis"],
    tone: "sage",
    monogram: "CL",
    motif: "lens",
    problem:
      "Civic complaints arrive in mixed formats and languages, and manual triage makes it difficult to see which issues need attention first.",
    built: [
      "NLP and computer-vision classification across complaint categories, reaching 70% accuracy.",
      "A priority-scoring engine weighting severity, report frequency, location density and resolution status.",
      "A multilingual RAG assistant.",
      "Role-based dashboards for citizens and authorities.",
    ],
    tech: ["Python", "FastAPI", "Flutter", "MongoDB", "Docker", "Redis"],
    outcome:
      "Complaint classification reached 70% accuracy across categories, with priority scoring and separate dashboards for citizens and authorities.",
    metrics: [
      { value: 70, suffix: "%", label: "Classification accuracy" },
      { value: 4, label: "Scoring signals" },
      { value: 2, label: "Role-based dashboards" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
  {
    slug: "lifepilot",
    number: "04",
    title: "LifePilot",
    subtitle: "Document-to-Action Assistant",
    summary:
      "Turns bills, warranties, certificates and agreements into organised, calendar-ready actions.",
    year: "Oct 2026",
    tags: ["Python", "Streamlit", "SQL", "OCR", "NLP", "Plotly"],
    tone: "sky",
    monogram: "LP",
    motif: "doc",
    problem:
      "The dates, amounts and obligations that matter are buried inside bills, warranties, certificates and agreements.",
    built: [
      "Extracts dates, names, amounts and obligations from documents into a SQL database.",
      "Per-field confidence scores, with an optional LLM fallback.",
      "A rule-based engine that turns extracted data into prioritised deadlines, reminders and downloadable .ics calendar files.",
      "A Streamlit dashboard for task tracking and monthly spending analysis.",
    ],
    tech: ["Python", "Streamlit", "SQL", "OCR", "NLP", "Plotly"],
    outcome:
      "Documents become a prioritised action list with reminders and downloadable .ics files, backed by confidence scores for every extracted field.",
    metrics: [
      { value: 4, label: "Document types" },
      { value: 100, suffix: "%", label: "Fields scored" },
      { value: 1, suffix: "-click", label: "Calendar export" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
  {
    slug: "scoutx",
    number: "05",
    title: "ScoutX",
    subtitle: "Sports Talent Discovery Platform",
    summary:
      "A sports talent discovery platform where players showcase skills and coaches find them.",
    year: "Aug 2026",
    tags: ["Flutter", "Cloud Firestore"],
    tone: "plum",
    monogram: "SX",
    motif: "play",
    problem:
      "Promising players are hard for coaches to discover, and trials are scattered across different channels.",
    built: [
      "Players showcase skills through highlight videos; coaches discover talent and post trials.",
      "Designed the UI and the Cloud Firestore database.",
      "Built an AI chatbot for conversational search of players, trials and highlights.",
      "Available on web, Android and Windows.",
    ],
    tech: ["Flutter", "Cloud Firestore"],
    outcome:
      "A single product for players and coaches, available on web, Android and Windows, with conversational search across players, trials and highlights.",
    metrics: [
      { value: 3, label: "Platforms shipped" },
      { value: 1, label: "Conversational search" },
      { value: 2, label: "User roles" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
  {
    slug: "spencer",
    number: "06",
    title: "SPENCER",
    subtitle: "Smart Medicine Dispensing System",
    summary:
      "A smart medicine dispensing system that digitises the prescription hand-off.",
    year: "Mar 2026",
    tags: ["ASP.NET / .NET", "SQL Server"],
    tone: "sand",
    monogram: "SP",
    motif: "med",
    problem:
      "Prescription hand-offs between doctors and pharmacies are manual, which adds friction and room for error.",
    built: [
      "Digitises the prescription workflow by securely sending prescriptions from doctors to pharmacies.",
      "QR-code patient verification.",
      "Automated dispensing and integrated payments to reduce manual intervention.",
    ],
    tech: ["ASP.NET / .NET", "SQL Server"],
    outcome:
      "A digitised path from prescription to dispensing, with QR-code patient verification, automated dispensing and integrated payments.",
    metrics: [
      { value: 2, label: "Verified hand-off" },
      { value: 100, suffix: "%", label: "Digital workflow" },
      { value: 1, suffix: " QR", label: "Patient check" },
    ],
    githubUrl: "",
    liveUrl: "",
    screenshot: "",
  },
];

export const experience = {
  company: "Nth Space Solutions Pvt Ltd",
  location: "Bengaluru",
  role: "Summer Intern — Full Stack Developer",
  product: "Nextrippy",
  start: "March 2025",
  end: "December 2025",
  dateRange: "March 2025 – Dec 2025",
  tools: ["PHP", "JavaScript", "REST APIs", "MySQL", "Web Hosting"],
  bullets: [
    "Developed and implemented a full-stack travel website — responsive frontend interfaces backed by a PHP backend supporting user interactions and travel enquiry forms.",
    "Integrated and tested APIs to enable data exchange between frontend and backend components, improving application functionality and reliability.",
    "Implemented backend form-handling workflows, including processing user enquiries and integrating submission functionality.",
    "Gained hands-on experience in web hosting, deployment and backend configuration — successfully deployed the website for public access.",
    "Tested and refined frontend components to improve usability, responsiveness and the overall user experience.",
  ],
};

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "Kotlin", "SQL", "HTML5", "CSS3", "PHP"],
  },
  {
    label: "Web & Mobile",
    items: [
      "React.js",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "FastAPI",
      "ASP.NET",
    ],
  },
  {
    label: "Data & AI",
    items: [
      "Computer Vision",
      "OpenCV",
      "YOLOv8",
      "NLP",
      "OCR",
      "RAG",
      "pandas",
      "Plotly",
      "Streamlit",
    ],
  },
  {
    label: "Databases",
    items: [
      "MySQL",
      "PostgreSQL",
      "PostGIS",
      "MongoDB",
      "SQLite",
      "SQL Server",
      "Cloud Firestore",
    ],
  },
  {
    label: "Cloud & Tools",
    items: [
      "AWS (EC2, S3, RDS)",
      "Docker",
      "Redis",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
  {
    label: "Soft skills",
    items: [
      "Team Collaboration",
      "Adaptability",
      "Time Management",
      "Attention to Detail",
    ],
  },
];

export const certifications = [
  {
    title: "AWS Academy Graduate, Cloud Foundations",
    issuer: "AWS Academy",
    date: "Aug 2026",
  },
  {
    title: "Practical GenAI: Basics, Tools, Use Cases, Ethics, Future",
    issuer: "Infosys Springboard",
    date: "Jul 2026",
  },
  {
    title: "Programming Fundamentals using Python",
    issuer: "Infosys Springboard",
    date: "Jun 2026",
  },
  {
    title: "Introduction to Cyber Security",
    issuer: "Infosys Springboard",
    date: "Dec 2025",
  },
  {
    title: "Basic of Python",
    issuer: "Infosys Springboard",
    date: "Jun 2025",
  },
  {
    title: "Introduction to Film Studies",
    issuer: "NPTEL",
    date: "Jun 2025",
  },
];

export const beyond = {
  activity: "Kho Kho · CHRIST University",
  dateRange: "Jun 2024 – May 2025",
  body: "I played Kho Kho for CHRIST University from June 2024 to May 2025, representing the university in inter-college tournaments. Training alongside a full semester taught me to hold discipline and make quick, strategic decisions as a team.",
  close: "Those habits carry straight into how I build — moving fast, staying composed, and reading the whole field, not just my own lane.",
  chips: ["Teamwork", "Discipline", "Strategic decisions", "Composure"],
  values: [
    {
      label: "Training",
      detail: "Regular sessions through a full academic year",
    },
    {
      label: "Competition",
      detail: "Represented the university inter-college",
    },
    {
      label: "Balance",
      detail: "Held a full semester alongside the season",
    },
  ],
};

export const education = [
  {
    institution: "CHRIST (Deemed to be University)",
    qualification: "BCA",
    years: "2024–2027",
    score: "",
  },
  {
    institution: "St. Francis College",
    qualification: "CEBA (Commerce)",
    years: "2022–2024",
    score: "94%",
  },
  {
    institution: "Acts Secondary School",
    qualification: "ICSE, Class X",
    years: "2022",
    score: "84.67%",
  },
];

export const contact = {
  label: "Contact",
  heading: "Let’s build something together.",
  emailLabel: "Email",
  linkedinLabel: "LinkedIn",
  resumeLabel: "Download résumé",
  copyLabel: "Copy email",
  copiedLabel: "Email copied",
  availability: "Open to internships and entry-level roles",
  footerNote: "Designed and built in Bengaluru.",
};
