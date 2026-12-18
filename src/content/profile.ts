/** Personal and professional facts. Sources are listed in docs/PROJECT_CONTENT.md. */

export const profile = {
  name: "Oorjitha Bhimavarapu",
  shortName: "Oorjitha",
  email: "oorjitha2004@gmail.com",
  links: {
    github: "https://github.com/oorjithareddy",
    linkedin: "https://www.linkedin.com/in/oorjitha-bhimavarapu-2a58b3257/",
  },
  headline: "Engineer working across software, data and embedded systems.",
  intro:
    "I build things end to end: interfaces, backend services and databases, data and machine-learning pipelines, and microcontroller firmware. Most of my work starts with a practical problem and ends with something I can test and measure.",
  education: {
    degree: "B.Tech, Electronics and Computer Engineering (EAC)",
    school: "Amrita Vishwa Vidyapeetham, Bengaluru",
    period: "2022 — 2026",
    grade: "CGPA 8.46 / 10",
  },
  interests: [
    "Software engineering",
    "Full-stack development",
    "Frontend engineering",
    "Backend engineering",
    "Data analytics",
    "Artificial intelligence",
    "Embedded systems",
    "Product development",
  ],
};

/** Toolkit as listed on the GitHub profile README (the owner's own list). */
export const toolkit: { area: string; color: string; tools: string[] }[] = [
  { area: "Programming", color: "#e4572e", tools: ["Python", "JavaScript", "TypeScript", "SQL", "C/C++"] },
  { area: "Frontend", color: "#f2a93b", tools: ["HTML", "CSS", "React", "Next.js", "Vite", "Tailwind CSS"] },
  { area: "Backend", color: "#9cc7e8", tools: ["Flask", "Node.js", "Express", "REST APIs", "WebSockets"] },
  { area: "Data & databases", color: "#7fb8a4", tools: ["Pandas", "NumPy", "MySQL", "SQLite", "PostgreSQL", "Supabase", "CognoDB"] },
  { area: "AI & ML", color: "#b9a6f2", tools: ["Scikit-learn", "TensorFlow", "OpenCV", "YOLOv8", "LangChain", "FAISS"] },
  { area: "Engineering tools", color: "#fffaf0", tools: ["Git", "GitHub", "Docker (foundational)", "VS Code"] },
  { area: "Embedded", color: "#f2a93b", tools: ["ESP32", "STM32", "Arduino"] },
];

/** Capabilities, each tied to the projects that demonstrate it. No self-ratings. */
export const capabilities: {
  layer: string;
  label: string;
  tools: string[];
  evidence: string[]; // project slugs
}[] = [
  {
    layer: "05",
    label: "Interface",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Canvas API", "Vite"],
    evidence: ["codeatlas", "collaborative-canvas", "wonderfoundry", "manan"],
  },
  {
    layer: "04",
    label: "Backend & real-time",
    tools: ["Node.js", "Express", "Flask", "REST", "WebSockets"],
    evidence: ["collaborative-canvas", "codeatlas", "enterprise-knowledge-assistant", "vensora"],
  },
  {
    layer: "03",
    label: "Data & databases",
    tools: ["SQL", "PL/SQL", "Oracle", "SQLite", "PostgreSQL", "Graph (openCypher)", "Pandas"],
    evidence: ["water-supply-management", "codeatlas", "enterprise-knowledge-assistant"],
  },
  {
    layer: "02",
    label: "AI & machine learning",
    tools: ["scikit-learn", "TensorFlow", "YOLOv8", "OpenCV", "FAISS", "LangChain"],
    evidence: ["enterprise-knowledge-assistant", "manan", "fod-detection", "smart-diet-curation", "material-recognition-glove"],
  },
  {
    layer: "01",
    label: "Embedded & real-time",
    tools: ["C / C++", "STM32", "ESP32", "Arduino", "UART", "Sensors"],
    evidence: ["warehouse-robot-scheduler", "material-recognition-glove", "smart-soil-irrigation", "fod-detection"],
  },
];

export const experience: {
  role: string;
  org: string;
  period?: string;
  kind: "Work" | "Leadership" | "Engagement";
  points: string[];
  link?: { label: string; href: string };
  external?: { label: string; href: string };
}[] = [
  {
    role: "Founding Engineer",
    org: "Vensora",
    kind: "Work",
    points: [
      "Building a competitor-intelligence product, formerly SignalScout AI, that is still in development.",
      "Responsible for secure account workflows, workspace and data management, and product reliability.",
    ],
    link: { label: "Case study", href: "/work/vensora" },
    external: { label: "Live demo · pre-beta", href: "https://signal-scout-ai.pages.dev" },
  },
  {
    role: "Take-home engineering assignment",
    org: "Wexa AI (CognoDB)",
    kind: "Engagement",
    points: ["Designed and built CodeAtlas, a graph-based software architecture explorer, for the assignment."],
    link: { label: "CodeAtlas", href: "/work/codeatlas" },
  },
  {
    role: "Executive Member",
    org: "IEEE SIGHT Student Chapter, Amrita Bengaluru",
    period: "2023 — 2024",
    kind: "Leadership",
    points: ["Executive member of the student chapter of IEEE SIGHT (Special Interest Group on Humanitarian Technology)."],
  },
];

export const certifications = [
  { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
  { name: "AWS Academy Cloud Operations", issuer: "AWS Academy" },
  { name: "AWS Academy Machine Learning Foundations", issuer: "AWS Academy" },
];

export const publications = [
  {
    title: "Smart Diet Curation: Personalizing Nutrition for Multiple Health Conditions and Allergen Management",
    venue: "ICDMAI 2025 · Lecture Notes in Networks and Systems, Springer Nature Singapore",
    year: "2025",
    doi: "10.1007/978-981-96-6537-2_21",
    href: "https://doi.org/10.1007/978-981-96-6537-2_21",
    project: "smart-diet-curation",
    keywords: ["Content-based filtering", "Cosine similarity", "Gradient boosting", "Rule-based filtering", "Nutritional analysis"],
    finding: "The paper's abstract reports 86% accuracy in predicting suitable meals for user requirements.",
  },
];

export const researchProjects = [
  {
    title: "Multimodal Material Recognition Glove",
    status: "Research prototype",
    project: "material-recognition-glove",
    summary:
      "Wearable sensing that combines tactile, electrical and olfactory signals on an ESP32-S3, classified with deep learning. Reported multimodal classification accuracy: 83%.",
  },
  {
    title: "Real-time scheduling on microcontrollers",
    status: "Academic project",
    project: "warehouse-robot-scheduler",
    summary: "An experimental comparison of RMS and EDF scheduling on an STM32 Cortex-M4, with theoretical bounds checked against observed behaviour.",
  },
];

/**
 * Role-specific resumes. Set `file` to a path under /public/resumes once the
 * finalised PDF is added; until then the page offers an email request instead.
 */
export const resumes: { slug: string; role: string; focus: string; file: string | null; highlights: string[] }[] = [
  { slug: "ai-engineer", role: "AI Engineer", focus: "Retrieval, ML pipelines, computer vision", file: null, highlights: ["enterprise-knowledge-assistant", "material-recognition-glove", "smart-diet-curation", "fod-detection"] },
  { slug: "software-engineer", role: "Software Engineer", focus: "Systems across the stack", file: null, highlights: ["vensora", "codeatlas", "collaborative-canvas", "warehouse-robot-scheduler"] },
  { slug: "data-analyst", role: "Data Analyst", focus: "SQL, Pandas, analysis and reporting", file: null, highlights: ["enterprise-knowledge-assistant", "safenav", "smart-diet-curation", "water-supply-management"] },
  { slug: "full-stack-engineer", role: "Full Stack Engineer", focus: "React, Node.js, Flask, databases", file: null, highlights: ["vensora", "codeatlas", "collaborative-canvas", "water-supply-management"] },
  { slug: "frontend-engineer", role: "Frontend Engineer", focus: "React, TypeScript, interaction and motion", file: null, highlights: ["wonderfoundry", "codeatlas", "collaborative-canvas"] },
  { slug: "backend-engineer", role: "Backend Engineer", focus: "APIs, real-time services, data models", file: null, highlights: ["vensora", "collaborative-canvas", "enterprise-knowledge-assistant", "water-supply-management"] },
  { slug: "prompt-engineer", role: "Prompt Engineer", focus: "LLM routing, grounding and evaluation", file: null, highlights: ["enterprise-knowledge-assistant"] },
];
