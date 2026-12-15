/**
 * Project content.
 *
 * Every statement here is traceable to a repository, README, source file or
 * publication listed in docs/PROJECT_CONTENT.md. Nothing is invented:
 * where a fact is unknown it is omitted, not guessed. Diagrams are labelled
 * as diagrams; no screenshot is shown that is not a real screenshot.
 */

export type Category =
  | "Full-stack"
  | "Software"
  | "AI & Data"
  | "Embedded"
  | "Research"
  | "Product";

export type Status =
  | "In development"
  | "In development · Pre-beta"
  | "Prototype"
  | "Academic project"
  | "Published research"
  | "Research prototype";

export type DemoKind =
  | "dependency-graph"
  | "canvas-sync"
  | "query-router"
  | "scheduler"
  | "diet-filter"
  | "sensor-fusion"
  | "detection-pipeline"
  | "product-flow"
  | "billing-flow"
  | "studio-layers"
  | "safety-score"
  | "irrigation-loop"
  | "breathing";

export type Project = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  /** Only set where a date is verifiable from a repo or publication. */
  period?: string;
  status: Status;
  categories: Category[];
  featured?: boolean;
  /** Visual motif used for the cover artwork. */
  motif: "graph" | "strokes" | "layers" | "wave" | "grid" | "radar" | "rings" | "blocks" | "route" | "leaf" | "studio" | "signal" | "calm";
  summary: string;
  problem: string;
  motivation?: string;
  solution: string;
  contributions: string[];
  stack: { group: string; items: string[] }[];
  architecture: { title: string; caption: string; steps: { label: string; detail: string }[] };
  features: string[];
  challenges: { challenge: string; response: string }[];
  results: { label: string; value: string; source: string }[];
  limitations: string[];
  future: string[];
  demo?: { kind: DemoKind; title: string; note: string };
  links: { label: string; href: string }[];
  visibility: "public" | "private";
  collaborators?: string;
};

const GH = "https://github.com/oorjithareddy";

export const projects: Project[] = [
  {
    slug: "vensora",
    index: "01",
    title: "Vensora",
    kicker: "Competitor intelligence platform",
    status: "In development · Pre-beta",
    categories: ["Product", "Full-stack", "Software"],
    featured: true,
    motif: "radar",
    summary:
      "A competitor-intelligence product, formerly SignalScout AI, that helps a business keep its sources, evidence, observations and briefings about competitors in one organised workspace.",
    problem:
      "Teams that watch competitors usually scatter what they find across bookmarks, screenshots, chats and spreadsheets. Evidence loses its source, observations lose their context, and briefings have to be rebuilt by hand each time.",
    motivation:
      "Vensora started as SignalScout AI, an exploration of how monitoring could be made structured rather than ad hoc. It is being built as a product for small businesses.",
    solution:
      "A workspace-based application in which sources, the evidence collected from them, the observations drawn from that evidence and the briefings written for the business are kept as connected records instead of loose files.",
    contributions: [
      "Founding engineer: product and application architecture",
      "Secure account workflows and workspace management",
      "Data organisation for sources, evidence, observations and briefings",
      "Product reliability work ahead of user testing",
    ],
    stack: [{ group: "Status", items: ["Private repository", "Stack details shared on request"] }],
    architecture: {
      title: "How information moves through a workspace",
      caption:
        "Conceptual flow. It shows the product model, not the private implementation.",
      steps: [
        { label: "Account", detail: "A person signs in and belongs to one or more workspaces." },
        { label: "Workspace", detail: "Each business's material stays inside its own workspace." },
        { label: "Sources", detail: "Competitors and the places they are watched." },
        { label: "Evidence", detail: "Material captured from a source, kept with where it came from." },
        { label: "Observations", detail: "What the evidence suggests, linked back to it." },
        { label: "Briefings", detail: "Summaries for the business built from observations." },
      ],
    },
    features: [
      "Workspace-scoped organisation of competitor material",
      "Evidence that stays linked to its source",
      "Observations and briefings built on top of evidence",
    ],
    challenges: [
      {
        challenge: "Keeping one business's data separate from another's.",
        response: "Workspace management and account security are treated as core features from the start rather than added later.",
      },
      {
        challenge: "Making collected material useful instead of just stored.",
        response: "Evidence, observations and briefings are modelled as linked records, so every claim in a briefing can be traced back.",
      },
    ],
    results: [],
    limitations: [
      "Pre-beta: not commercially launched. Remaining release checks are still in progress.",
      "The source code is private, so this page describes the product model rather than its implementation. The demo runs on the original SignalScout AI address.",
    ],
    future: ["User testing with small businesses", "Monitoring workflows built on the evidence model"],
    demo: {
      kind: "product-flow",
      title: "From source to briefing",
      note: "Interactive illustration of the product model. It is not a screenshot of the application.",
    },
    links: [{ label: "Live demo · pre-beta", href: "https://signal-scout-ai.pages.dev" }],
    visibility: "private",
  },
  {
    slug: "wonderfoundry",
    index: "02",
    title: "Wonderfoundry",
    kicker: "Personalised paper-goods design platform",
    status: "In development",
    categories: ["Product", "Full-stack", "Software"],
    featured: true,
    motif: "studio",
    summary:
      "A platform for designing personalised paper goods such as posters, cards, calendars and personal letters in an interactive design studio built on templates.",
    problem:
      "Personalised stationery is either fully custom, which is slow and expensive, or fully generic. There is little in between for someone who wants something personal without designing it from scratch.",
    solution:
      "An interactive design studio where a person starts from a template and customises it, with the product type (poster, card, calendar, letter) setting the format.",
    contributions: [
      "Product concept and platform development",
      "Interactive design studio",
      "Template-driven customisation",
    ],
    stack: [{ group: "Status", items: ["Private repository", "Stack details shared on request"] }],
    architecture: {
      title: "Studio model",
      caption: "Conceptual layering of a design. It shows the product model, not the private implementation.",
      steps: [
        { label: "Product", detail: "Poster, card, calendar or letter. Sets size and structure." },
        { label: "Template", detail: "A starting layout for that product." },
        { label: "Personalisation", detail: "The person's own text, choices and details." },
        { label: "Preview", detail: "The composed design shown back to them." },
      ],
    },
    features: ["Interactive design studio", "Template-based customisation", "Several paper-goods formats"],
    challenges: [
      {
        challenge: "Giving freedom to personalise without letting designs break.",
        response: "Templates define the structure and personalisation works inside it.",
      },
    ],
    results: [],
    limitations: [
      "In development. Not every planned format or feature works yet, and the product has not launched.",
      "The source code is private.",
    ],
    future: ["Complete the remaining product formats", "Ordering and fulfilment"],
    demo: {
      kind: "studio-layers",
      title: "Template + personalisation",
      note: "Interactive illustration of the studio concept. It is not the real studio.",
    },
    links: [{ label: "Live demo · in development", href: "https://wonderfoundry-git-feat-enchanted-pape-a95823-oorjithas-projects.vercel.app/app" }],
    visibility: "private",
  },
  {
    slug: "manan",
    index: "03",
    title: "Manan",
    kicker: "Private, AI-guided self-care companion",
    period: "2026",
    status: "Prototype",
    categories: ["Full-stack", "AI & Data", "Product"],
    featured: true,
    motif: "calm",
    summary:
      "Manan (मनन, \u2018reflection\u2019) is a self-care web app built for India. It has mood check-ins, calming tools, 7-day self-guided programs, a private journal and an AI companion. There are no accounts and no human counsellors in the app, and personal data stays on the user\u2019s device.",
    problem:
      "Someone who wants a quiet moment to reflect often has to sign up, hand over personal data, or talk to a person before they can start. A general-purpose chatbot is not designed to notice a crisis or to keep what people share private.",
    motivation:
      "It began as a mental-wellness website idea and grew into a privacy-first prototype that is still being developed.",
    solution:
      "A Next.js app where everything personal (mood history, journal, program progress) is kept in the browser\u2019s localStorage and can be wiped in one tap. The AI companion runs through a server route that checks every message for crisis language before the model sees it, and routes those messages to helplines instead.",
    contributions: [
      "Designed and built the full app: home, Talk, Mood, Calm tools, Programs, Journal, Settings",
      "Server-side safety layer: English, Hindi (Devanagari) and Hinglish crisis patterns checked before and after the model",
      "Provider-agnostic AI layer (Gemini, OpenAI or Anthropic) using plain fetch, with model fallback",
      "Rate limiting on Upstash Redis with salted, hashed IPs and a global daily cap",
      "Bilingual interface (English and हिन्दी), privacy policy, terms and an 18+ first-visit notice",
    ],
    stack: [
      { group: "App", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4"] },
      { group: "AI", items: ["Gemini (default)", "OpenAI", "Anthropic", "Plain fetch, no SDKs"] },
      { group: "Platform", items: ["Vercel", "Upstash Redis", "localStorage"] },
      { group: "Testing", items: ["node:test"] },
    ],
    architecture: {
      title: "One message, safely",
      caption: "Flow of src/app/api/chat/route.ts in the repository.",
      steps: [
        { label: "Trim", detail: "Only the last 20 messages, each capped at 2,000 characters, are kept." },
        { label: "Safety check", detail: "Crisis language is detected on the server first. The model never sees a crisis message." },
        { label: "Rate limit", detail: "Per-minute, per-day and global limits, keyed by a salted hash of the IP." },
        { label: "Companion", detail: "The Listen, Reframe or Calm prompt goes to the configured model." },
        { label: "Check reply", detail: "The model can flag risk itself, and its reply is checked again." },
        { label: "Respond", detail: "Either the reply, or the reply with a tap-to-call helpline card." },
      ],
    },
    features: [
      "AI companion with Listen, Reframe (CBT-style) and Calm modes",
      "Helpline card (Tele-MANAS 14416, emergency 112) triggered by crisis language",
      "One-tap mood check-in with a 14-day chart",
      "Paced breathing and 5-4-3-2-1 grounding, which work without AI",
      "7-day programs: exam stress, work burnout, sleep, overthinking",
      "Private journal and one-tap \u2018delete all my data\u2019",
    ],
    challenges: [
      {
        challenge: "Making sure a person in crisis is never left alone with a language model.",
        response:
          "Detection runs on the server before the model and again on its output, and is deliberately over-inclusive. Crisis replies are never rate-limited.",
      },
      {
        challenge: "Detecting crisis language in Hindi as well as English.",
        response: "Separate pattern sets for English, Hinglish and Devanagari. Devanagari patterns avoid \\b word boundaries, which don\u2019t work for that script.",
      },
      {
        challenge: "Keeping a free AI quota safe on a public site, without storing who people are.",
        response: "Upstash-backed limits that survive across server instances, with IPs salted and hashed before storage and a global daily cap.",
      },
    ],
    results: [],
    limitations: [
      "Prototype, still in development. It is a self-care tool, not therapy, diagnosis or emergency support.",
      "Crisis patterns and program content have not yet been clinically reviewed.",
      "English and Hindi only.",
    ],
    future: ["More Indian languages", "Voice input and output", "Offline support", "Optional encrypted sync across devices"],
    demo: {
      kind: "breathing",
      title: "Paced breathing, the way Manan does it",
      note: "A copy of the app\u2019s 4-2-6 breathing pacer. It runs entirely in your browser.",
    },
    links: [
      { label: "Live prototype", href: "https://manan-sepia.vercel.app/" },
      { label: "GitHub", href: `${GH}/manan` },
    ],
    visibility: "public",
  },
  {
    slug: "codeatlas",
    index: "04",
    title: "CodeAtlas",
    kicker: "Software architecture explorer",
    period: "2026",
    status: "Prototype",
    categories: ["Full-stack", "Software"],
    featured: true,
    motif: "graph",
    summary:
      "Upload a JavaScript or TypeScript repository and CodeAtlas parses it into a graph of files, functions, classes, imports and calls that you can search and explore.",
    problem:
      "Codebases are connected structures, but people usually read them one file at a time. Seeing which file defines what and which module imports which means a lot of manual tracing.",
    motivation:
      "Built for the Wexa AI CognoDB take-home assignment to show how a graph database can represent software architecture.",
    solution:
      "A Node.js service extracts a ZIP, walks the .js/.jsx/.ts/.tsx files, parses each one with Babel and writes the entities and relationships to CognoDB as a graph. A React client draws that graph with a force layout and lets you search nodes and inspect their relationships.",
    contributions: [
      "Designed the graph data model (Repository, File, Function, Class, Import, Call)",
      "Built the Babel-based parser and repository scanner",
      "Wrote the Express upload, graph and search APIs and the openCypher queries",
      "Built the React + Vite client with force-graph visualisation and node details",
    ],
    stack: [
      { group: "Frontend", items: ["React 19", "Vite", "Tailwind CSS", "react-force-graph", "d3-force"] },
      { group: "Backend", items: ["Node.js", "Express 5", "Multer", "unzipper"] },
      { group: "Parsing", items: ["@babel/parser", "@babel/traverse"] },
      { group: "Database", items: ["CognoDB", "openCypher", "neo4j-driver"] },
    ],
    architecture: {
      title: "Upload to graph",
      caption: "Pipeline as implemented in the server/ directory of the repository.",
      steps: [
        { label: "Upload", detail: "ZIP received by Express via Multer." },
        { label: "Extract", detail: "unzipper expands it into a workspace folder." },
        { label: "Scan", detail: "repositoryScanner collects .js, .jsx, .ts and .tsx files." },
        { label: "Parse", detail: "Babel AST traversal records imports, functions, classes and calls." },
        { label: "Store", detail: "graphBuilder writes nodes and CONTAINS / DEFINES / IMPORTS / CALLS edges." },
        { label: "Explore", detail: "React client renders the graph, search and node details." },
      ],
    },
    features: [
      "ZIP upload of JavaScript/TypeScript repositories",
      "Automatic parsing with JSX and TypeScript support",
      "Interactive force-directed graph",
      "File search and node relationship inspection",
    ],
    challenges: [
      {
        challenge: "Code relationships need many joins in a relational model.",
        response: "Stored as a graph so Repository → File → Function → Call is one multi-hop traversal.",
      },
      {
        challenge: "Parsing mixed JS, JSX and TypeScript.",
        response: "One Babel parser configured with the jsx, typescript and classProperties plugins.",
      },
    ],
    results: [],
    limitations: [
      "Only identifier calls are recorded, so member calls such as obj.method() are not.",
      "No function-to-function call hierarchy yet.",
    ],
    future: ["Function-to-function dependency graph", "Circular and dead-code detection", "Export to JSON / GraphML"],
    demo: {
      kind: "dependency-graph",
      title: "A dependency graph you can pull apart",
      note: "Uses the same node and edge types as CodeAtlas, applied to a small sample repository. It runs in your browser with no server.",
    },
    links: [{ label: "GitHub", href: `${GH}/codeatlas` }],
    visibility: "public",
  },
  {
    slug: "collaborative-canvas",
    index: "05",
    title: "Collaborative Canvas",
    kicker: "Real-time shared drawing",
    period: "2025",
    status: "Prototype",
    categories: ["Full-stack", "Software"],
    featured: true,
    motif: "strokes",
    summary:
      "A drawing board that several people can use at once, synchronised over native WebSockets with no Socket.io and no drawing libraries.",
    problem:
      "Shared drawing needs every client to agree on what is on the canvas, including after undo, redo or a late join, while still feeling instant to the person drawing.",
    solution:
      "Each client draws locally first, then sends compact stroke messages. A Node.js server holds the canvas as a list of stroke objects in memory and broadcasts changes. New clients receive the full state through SYNC_STATE.",
    contributions: [
      "Designed the JSON message protocol (DRAW, STROKE, SYNC_STATE, UNDO, REDO, CLEAR, CURSOR, PRESENCE)",
      "Implemented the server, room and drawing-state modules",
      "Built the canvas renderer, toolbar and live cursors in plain JavaScript",
    ],
    stack: [
      { group: "Client", items: ["HTML5 Canvas", "JavaScript", "CSS"] },
      { group: "Server", items: ["Node.js", "Express", "ws (native WebSocket)"] },
    ],
    architecture: {
      title: "One stroke, every screen",
      caption: "Message flow as documented in ARCHITECTURE.md.",
      steps: [
        { label: "Draw", detail: "canvas.js renders the stroke locally straight away." },
        { label: "Send", detail: "websocket.js sends throttled segments (about every 16 ms)." },
        { label: "Store", detail: "drawing-state.js appends the stroke object." },
        { label: "Broadcast", detail: "server.js relays it to every client in the room." },
        { label: "Replay", detail: "Late joiners receive SYNC_STATE and redraw." },
      ],
    },
    features: [
      "Live drawing across clients",
      "Brush colour, width and eraser",
      "Global undo / redo / clear",
      "Presence list and live cursors",
    ],
    challenges: [
      {
        challenge: "Undo that stays consistent for everyone.",
        response: "Strokes carry an active flag. Undo and redo toggle the flag on the server and the state is rebroadcast.",
      },
      {
        challenge: "Not flooding the network while drawing.",
        response: "Messages carry only coordinates, colour and width, and are throttled.",
      },
    ],
    results: [],
    limitations: ["Undo/redo is global rather than per-user", "State lives in memory only", "No authentication"],
    future: ["Per-user undo", "Persistent rooms", "Shape and text tools"],
    demo: {
      kind: "canvas-sync",
      title: "Two clients, one canvas",
      note: "A local simulation of the protocol. Both clients run in this page, with a simulated network delay.",
    },
    links: [{ label: "GitHub", href: `${GH}/collaborative-canvas` }],
    visibility: "public",
  },
  {
    slug: "enterprise-knowledge-assistant",
    index: "06",
    title: "Enterprise Knowledge Assistant",
    kicker: "Documents + database question answering",
    period: "2026",
    status: "Prototype",
    categories: ["AI & Data", "Software"],
    featured: true,
    motif: "layers",
    summary:
      "A Flask service that answers questions from uploaded PDFs, from a SQL database, or from both, choosing which route to take for each question.",
    problem:
      "Business questions often need two kinds of source: policies sit in documents and numbers sit in a database. Most assistants only handle one of them.",
    solution:
      "An LLM router labels each question SQL, RAG or HYBRID. Document questions use a FAISS index of chunked PDF text. Data questions are turned into SQL, checked by a validator that allows only reads, and run against SQLite. Hybrid questions combine both.",
    contributions: [
      "PDF ingestion with PyMuPDF, text cleaning and overlapping chunking",
      "Embedding generation and FAISS index with a metadata store",
      "Query router, SQL generation and a read-only SQL validator",
      "Retrieval evaluation script and pytest tests for the validator",
    ],
    stack: [
      { group: "Backend", items: ["Python", "Flask", "SQLite"] },
      { group: "Retrieval", items: ["PyMuPDF", "FAISS", "Gemini embeddings"] },
      { group: "Orchestration", items: ["LangChain", "Gemini"] },
      { group: "Data", items: ["Pandas", "Olist e-commerce dataset"] },
      { group: "Testing", items: ["pytest"] },
    ],
    architecture: {
      title: "Route, retrieve, answer",
      caption: "Services under app/services in the repository.",
      steps: [
        { label: "Ingest", detail: "Uploaded PDFs are recorded, cleaned and split into 400-word chunks with an 80-word overlap." },
        { label: "Index", detail: "Chunks are embedded and added to a FAISS index with page metadata." },
        { label: "Route", detail: "query_router labels the question SQL, RAG or HYBRID." },
        { label: "SQL path", detail: "Generated SQL must pass sql_validator before it runs." },
        { label: "RAG path", detail: "The top-k chunks are retrieved and used to ground the answer." },
        { label: "Answer", detail: "The answer is generated with its supporting SQL or passages." },
      ],
    },
    features: ["PDF upload and indexing", "Natural-language questions over a SQL database", "Hybrid answers that use documents and data"],
    challenges: [
      {
        challenge: "Running model-generated SQL safely.",
        response:
          "The validator accepts only SELECT or WITH, rejects write keywords and multiple statements, and allows only known tables or locally defined CTEs. It is covered by pytest cases.",
      },
      {
        challenge: "Checking that retrieval actually finds the right pages.",
        response: "An evaluation script tests whether the expected document and page appear in the top-k results for a labelled question set.",
      },
    ],
    results: [],
    limitations: ["Needs a Gemini API key to run", "Accepts PDFs only", "No front-end client in the repository"],
    future: ["Report retrieval hit-rate figures", "A web interface", "More document types"],
    demo: {
      kind: "query-router",
      title: "Which path does a question take?",
      note: "The example questions and route labels come from the router prompt in the repository. Nothing here calls a model.",
    },
    links: [{ label: "GitHub", href: `${GH}/enterprise-rag-assistant` }],
    visibility: "public",
  },
  {
    slug: "warehouse-robot-scheduler",
    index: "07",
    title: "Warehouse Robot Controller",
    kicker: "EDF vs RMS on STM32",
    status: "Academic project",
    categories: ["Embedded", "Software"],
    featured: true,
    motif: "blocks",
    summary:
      "A simulated warehouse-robot controller on an STM32 Nucleo-F446RE that runs four periodic tasks under Rate Monotonic or Earliest Deadline First scheduling. The board's user button switches between them at runtime.",
    problem:
      "A robot controller has jobs with different rates and deadlines, such as motion, path planning, telemetry and diagnostics. The scheduling policy decides whether those deadlines are met.",
    solution:
      "Both schedulers are implemented in C/C++ on the microcontroller. Each task has a period, execution time and deadline. The firmware tracks CPU usage and deadline misses and prints metrics over UART.",
    contributions: [
      "Implemented the RMS and EDF task selection in firmware",
      "Runtime mode switching on the PC13 user button with an LED indicator",
      "CPU utilisation and deadline-miss tracking",
      "Compared theoretical bounds with observed behaviour",
    ],
    stack: [
      { group: "Hardware", items: ["STM32 Nucleo-F446RE", "ARM Cortex-M4"] },
      { group: "Software", items: ["C / C++", "Arduino IDE", "UART"] },
    ],
    architecture: {
      title: "Scheduler loop",
      caption: "Flow of rts_code.ino.",
      steps: [
        { label: "Tasks", detail: "Motion (1 s), Path planning (2 s), Telemetry (5 s), Diagnostics (10 s)." },
        { label: "Select", detail: "RMS picks the shortest period and EDF picks the nearest deadline." },
        { label: "Execute", detail: "The chosen task runs for its execution time." },
        { label: "Measure", detail: "CPU usage and deadline misses are accumulated." },
        { label: "Report", detail: "Metrics are printed over UART, and the button toggles the mode." },
      ],
    },
    features: ["RMS and EDF on real hardware", "Runtime switching", "UART metrics"],
    challenges: [
      {
        challenge: "Checking that the task set is schedulable before relying on it.",
        response: "Utilisation is 75%, under the RMS bound of 75.68% for four tasks and under EDF's 100%.",
      },
    ],
    results: [
      { label: "Total utilisation", value: "75%", source: "Repository README" },
      { label: "Observed CPU (RMS)", value: "56–76%", source: "Repository README" },
      { label: "Observed CPU (EDF)", value: "56–73%", source: "Repository README" },
      { label: "Deadline misses", value: "0 in both modes", source: "Repository README" },
    ],
    limitations: ["Task execution is simulated with busy-waiting rather than real robot workloads"],
    future: ["Aperiodic tasks and overload behaviour", "Port to an RTOS for comparison"],
    demo: {
      kind: "scheduler",
      title: "Run the same task set under both schedulers",
      note: "Computed in your browser from the task set in the repository README.",
    },
    links: [{ label: "GitHub", href: `${GH}/Simulation-of-Autonomous-Warehouse-Robot-Controller--Comparison-of-EDF-and-RMS` }],
    visibility: "public",
    collaborators: "With Chevuri Sri Bhavani · supervised by Dr. Chinthala Ramesh",
  },
  {
    slug: "material-recognition-glove",
    index: "08",
    title: "Material Recognition Glove",
    kicker: "Multimodal wearable sensing",
    status: "Research prototype",
    categories: ["Research", "Embedded", "AI & Data"],
    featured: true,
    motif: "signal",
    summary:
      "A wearable glove that combines tactile, electrical and olfactory sensing on an ESP32-S3 and uses deep learning to recognise the material being touched.",
    problem:
      "A single sensing channel often cannot tell materials apart. Two surfaces can feel similar but differ electrically or chemically.",
    solution:
      "The glove fuses several channels, including tactile and electrical/capacitive signals and gas readings from a BME688 sensor, and classifies them with a deep learning model.",
    contributions: ["Research on a wearable that combines tactile, electrical and olfactory signals for material recognition"],
    stack: [
      { group: "Hardware", items: ["ESP32-S3", "BME688 gas sensor", "Tactile and capacitive sensing"] },
      { group: "Learning", items: ["Deep learning", "Signal processing"] },
    ],
    architecture: {
      title: "Sense, fuse, classify",
      caption: "Conceptual pipeline.",
      steps: [
        { label: "Touch", detail: "Tactile response of the surface." },
        { label: "Electrical", detail: "Capacitive and electrical characteristics." },
        { label: "Smell", detail: "Volatile compounds measured by the BME688." },
        { label: "Fuse", detail: "Channels are combined on the ESP32-S3." },
        { label: "Classify", detail: "A deep learning model predicts the material." },
      ],
    },
    features: ["Three sensing modalities", "Wearable form factor", "On-device data collection"],
    challenges: [
      {
        challenge: "Materials that look identical to one sensor.",
        response: "Several independent channels are combined, so each covers cases where another is ambiguous.",
      },
    ],
    results: [{ label: "Multimodal classification accuracy", value: "83%", source: "Reported in the research draft" }],
    limitations: ["Research prototype", "Paper not yet listed as published"],
    future: ["Larger material set", "Smaller form factor"],
    demo: {
      kind: "sensor-fusion",
      title: "Why one channel is not enough",
      note: "Illustrative signals only. These are not recorded measurements.",
    },
    links: [],
    visibility: "private",
  },
  {
    slug: "smart-diet-curation",
    index: "09",
    title: "Smart Diet Curation",
    kicker: "Personalised nutrition · published research",
    period: "Published 2025",
    status: "Published research",
    categories: ["Research", "AI & Data"],
    featured: true,
    motif: "leaf",
    summary:
      "A meal-planning system that filters recipes by health conditions, allergies and dietary preference, then checks them against nutritional needs. Published by Springer in 2025.",
    problem:
      "People managing several conditions at once, such as diabetes, blood pressure and lactose or gluten intolerance, get little help from planners that handle one constraint at a time.",
    solution:
      "Recipes from an Indian food dataset are filtered step by step: dietary preference, then allergens found in the ingredient text, then health-condition rules, then nutrient targets by age and gender. The result is a meal plan that can be exported as a PDF.",
    contributions: [
      "Recipe dataset preparation and ingredient-text filtering",
      "Allergen and health-condition rule layers",
      "Nutrient recommendation tables by age and gender",
      "Tkinter interface and PDF report generation",
      "Co-authored the published paper",
    ],
    stack: [
      { group: "Data", items: ["Python", "Pandas", "NumPy"] },
      { group: "Methods (paper)", items: ["Content-based filtering", "Cosine similarity", "Gradient boosting", "Rule-based filtering"] },
      { group: "Interface", items: ["Tkinter", "FPDF"] },
    ],
    architecture: {
      title: "Successive filters",
      caption: "Stages as they appear in the project notebook.",
      steps: [
        { label: "Profile", detail: "Age, gender, conditions, allergies and diet type." },
        { label: "Preference", detail: "Vegetarian or non-vegetarian." },
        { label: "Allergens", detail: "Recipes with flagged ingredients are removed." },
        { label: "Conditions", detail: "Rules for diabetes, high or low blood pressure and intolerances." },
        { label: "Nutrition", detail: "Compared against recommended intake." },
        { label: "Plan", detail: "Breakfast, lunch and dinner, exported as a PDF." },
      ],
    },
    features: ["Multiple conditions handled at once", "Allergen elimination", "PDF meal plans"],
    challenges: [
      {
        challenge: "Constraints that interact, such as diabetic and lactose-free and vegetarian.",
        response: "Filters are applied one after another, so each constraint narrows what the previous one left.",
      },
    ],
    results: [
      { label: "Reported accuracy", value: "86%", source: "Paper abstract, ICDMAI 2025" },
    ],
    limitations: ["Desktop prototype", "Rules reflect general guidance and are not clinical advice"],
    future: ["BMI and calorie estimation", "Mobile version"],
    demo: {
      kind: "diet-filter",
      title: "Watch the recipe pool narrow",
      note: "Counts are illustrative proportions, not figures from the dataset.",
    },
    links: [
      { label: "Publication (DOI)", href: "https://doi.org/10.1007/978-981-96-6537-2_21" },
      { label: "GitHub", href: `${GH}/Smart-Diet-Curation` },
    ],
    visibility: "public",
  },
  {
    slug: "fod-detection",
    index: "10",
    title: "FOD Detection",
    kicker: "Runway debris detection",
    status: "Academic project",
    categories: ["AI & Data", "Embedded"],
    motif: "grid",
    summary:
      "Detects foreign object debris such as pins, caps, stones and wire on runways, using a YOLOv8 Nano model fed by images from an ESP32-CAM.",
    problem:
      "Debris on a runway can damage aircraft. Manual sweeps are slow and periodic.",
    solution:
      "An ESP32-CAM streams images over the local network to a host that runs a YOLOv8 Nano detector and draws bounding boxes around any debris it finds.",
    contributions: ["Dataset preparation in YOLO format", "Model training and evaluation", "ESP32-CAM integration with the host detector"],
    stack: [
      { group: "Vision", items: ["YOLOv8 Nano", "Ultralytics", "OpenCV", "Python"] },
      { group: "Hardware", items: ["ESP32-CAM", "CH340 USB programmer"] },
    ],
    architecture: {
      title: "Camera to bounding box",
      caption: "Pipeline described in the repository README.",
      steps: [
        { label: "Capture", detail: "ESP32-CAM with standard streaming firmware." },
        { label: "Stream", detail: "Frames are sent to the host over a local IP address." },
        { label: "Detect", detail: "YOLOv8 Nano is trained for 100 epochs on 4,000+ annotated images." },
        { label: "Display", detail: "Bounding boxes are drawn on each frame." },
      ],
    },
    features: ["Real-time detection demonstration", "Low-cost hardware", "Lightweight model suited to edge use"],
    challenges: [
      {
        challenge: "Keeping inference light enough for low-cost hardware.",
        response: "YOLOv8 Nano was chosen for speed. The camera runs unmodified streaming firmware and detection runs on the host.",
      },
    ],
    results: [
      { label: "Annotated images", value: "4,000+", source: "Repository README" },
      { label: "Reported detection accuracy", value: "99.4% on test set", source: "Repository README" },
    ],
    limitations: ["Detection runs on a host computer, not on the camera", "A single 'FOD' class in the training configuration"],
    future: ["Material-type classification", "Drone-based coverage"],
    demo: { kind: "detection-pipeline", title: "Frame by frame", note: "Illustrative frame. It is not model output." },
    links: [{ label: "GitHub", href: `${GH}/FOD` }],
    visibility: "public",
  },
  {
    slug: "water-supply-management",
    index: "11",
    title: "Water Supply Management",
    kicker: "Database-driven municipal operations",
    period: "Feb — May 2025",
    status: "Academic project",
    categories: ["Full-stack", "Software"],
    motif: "rings",
    summary:
      "A web application for a municipal water department covering customers, connection requests, sources, distribution units, billing and payments, built around an Oracle database.",
    problem: "Connection requests, meter readings, bills and payments handled on paper lead to errors and duplicated work.",
    solution:
      "A Flask application with separate admin and customer portals on top of an Oracle schema. PL/SQL triggers do the automatic work: calculating bill amounts, marking bills paid and preventing double payment.",
    contributions: [
      "Designed the schema: 8 tables, 8 views, 5 triggers",
      "Wrote PL/SQL triggers for billing automation and validation",
      "Built the Flask routes and role-based admin/customer portals",
    ],
    stack: [
      { group: "Database", items: ["Oracle XE", "PL/SQL", "Views", "Triggers"] },
      { group: "Application", items: ["Python", "Flask", "Jinja templates", "python-oracledb", "Flask-Bcrypt"] },
    ],
    architecture: {
      title: "Request to payment",
      caption: "Workflow from the repository README.",
      steps: [
        { label: "Request", detail: "Customer applies, creating a CONNECTION_REQUEST." },
        { label: "Approve", detail: "Admin approval creates WATER_CONNECTION and WATER_METER." },
        { label: "Bill", detail: "A reading inserts into BILLING and a trigger computes the amount." },
        { label: "Pay", detail: "PAYMENT is inserted and a trigger marks the bill Paid." },
        { label: "Guard", detail: "A trigger rejects payment on a bill that is already paid." },
      ],
    },
    features: ["Admin and customer portals", "Automatic billing", "Duplicate-payment protection"],
    challenges: [
      {
        challenge: "Keeping billing consistent whatever the application layer does.",
        response: "The rules live in database triggers, so they hold for every insert.",
      },
    ],
    results: [],
    limitations: ["Runs locally against Oracle XE", "Sample data only"],
    future: ["Usage analytics", "Online payment gateway integration"],
    demo: { kind: "billing-flow", title: "Trigger-driven billing", note: "Step through the workflow. It is a simulation, not a live database." },
    links: [{ label: "GitHub", href: `${GH}/Water-Supply-Management` }],
    visibility: "public",
  },
  {
    slug: "safenav",
    index: "12",
    title: "SafeNav",
    kicker: "Safety-first route scoring",
    status: "Academic project",
    categories: ["AI & Data"],
    motif: "route",
    summary:
      "Scores alternative routes on safety rather than speed by combining a KNN crime-density model with the density of public places along each segment.",
    problem: "Navigation apps optimise for time and distance, but at night many people care more about which route feels safe.",
    solution:
      "Each route is split into bounding boxes. Crime density per box comes from a KNN model trained on LAPD data, and public-place density comes from the Google Places API. Safety score = places score − crime score.",
    contributions: ["Crime data preprocessing and safety-zone labelling", "KNN model (k = 30 chosen by the elbow method)", "Route segmentation and scoring", "Folium visualisation"],
    stack: [{ group: "Data & ML", items: ["Python", "Pandas", "scikit-learn", "Folium", "Matplotlib", "Google Places API"] }],
    architecture: {
      title: "Segment and score",
      caption: "Method from the repository README.",
      steps: [
        { label: "Routes", detail: "Alternative routes between two points." },
        { label: "Segment", detail: "Each route is split into bounding boxes." },
        { label: "Crime", detail: "KNN predicts crime density for each box." },
        { label: "Places", detail: "Public-place density for each box." },
        { label: "Score", detail: "Places minus crime, compared by time of day." },
      ],
    },
    features: ["Time-of-day aware", "Comparison of alternative routes", "Map visualisation"],
    challenges: [
      { challenge: "The safest route changes with the time of day.", response: "Crime data is bucketed into morning, afternoon, evening and night, and routes are scored for each." },
    ],
    results: [
      { label: "Crime records used", value: "282,000+", source: "Repository README" },
      { label: "Example", value: "Route I safer in the morning, Route II safer at night", source: "Repository README" },
    ],
    limitations: ["Depends on how fresh the crime data is", "Risk of bias against areas", "Does not account for events or protests"],
    future: ["User feedback", "Weather and footfall signals"],
    demo: { kind: "safety-score", title: "Morning vs night", note: "Values from the example analysis in the repository README." },
    links: [{ label: "GitHub", href: `${GH}/Safe-Navigation` }],
    visibility: "public",
  },
  {
    slug: "smart-soil-irrigation",
    index: "13",
    title: "Smart Soil Irrigation",
    kicker: "Bluetooth irrigation robot",
    status: "Academic project",
    categories: ["Embedded"],
    motif: "wave",
    summary:
      "An Arduino robot that waters soil only when moisture drops below a threshold, with manual Bluetooth control from a phone.",
    problem: "Fixed watering schedules overwater some soil and underwater the rest.",
    solution:
      "A mobile chassis carries a soil moisture sensor, a DHT11 sensor and a pump. The Arduino runs the pump only when moisture falls below 50%, and an HC-06 module allows manual control.",
    contributions: ["Sensor integration and threshold logic", "Motor control through the L298N driver", "Bluetooth control from a phone"],
    stack: [{ group: "Hardware", items: ["Arduino UNO", "Soil moisture sensor", "DHT11", "HC-06", "L298N", "Water pump"] }],
    architecture: {
      title: "Control loop",
      caption: "Working principle from the repository README.",
      steps: [
        { label: "Read", detail: "Soil moisture, temperature and humidity." },
        { label: "Decide", detail: "If moisture is below 50%, irrigate." },
        { label: "Act", detail: "Pump on or off." },
        { label: "Drive", detail: "Manual positioning over Bluetooth." },
      ],
    },
    features: ["Threshold-based irrigation", "Environmental monitoring", "Manual override"],
    challenges: [{ challenge: "Avoiding overwatering.", response: "The pump is gated by a moisture threshold rather than a timer." }],
    results: [],
    limitations: ["No autonomous navigation"],
    future: ["GPS navigation", "Solar power", "IoT dashboard"],
    demo: { kind: "irrigation-loop", title: "Threshold control", note: "Simulated moisture curve." },
    links: [{ label: "GitHub", href: `${GH}/Smart-Soil-Irrigation` }],
    visibility: "public",
  },
];

export const categories: Category[] = ["Full-stack", "Software", "AI & Data", "Embedded", "Research", "Product"];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
