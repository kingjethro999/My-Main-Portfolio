export type ProjectCategory =
  | "AI & Models"
  | "Full-Stack Web"
  | "Developer Tools"
  | "Security & Testing"
  | "Systems & Native";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  summary: string;
  year: string;
  role: string;
  status: string;
  image?: string;
  monogram?: string;
  tags: string[];
  problem: string;
  solution: string;
  architecture: string[];
  highlights: string[];
  metrics?: ProjectMetric[];
  liveUrl?: string;
  repoUrl?: string;
  secondaryUrl?: { label: string; href: string };
  featured?: boolean;
}

export interface TechStackItem {
  name: string;
  icon: string;
  role: string;
  invertOnDark?: boolean;
}

export interface TechStackGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  time: string;
  employment: string;
  results: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  year: string;
  focus: string;
}

export interface CertificationItem {
  cert: string;
  year: string;
  status: string;
}

export interface HFModelItem {
  id: string;
  name: string;
  baseModel: string;
  downloadsLabel: string;
  downloadsCount: number;
  summary: string;
  highlights: string[];
  url: string;
}

export interface BugBountyFindingItem {
  company: string;
  platform: string;
  severitySummary: string;
  criticalCount: number;
  mediumCount: number;
  lowCount: number;
  logo: string;
  darkBackdrop?: boolean;
  notes: string;
}

export interface AthleticsHighlightItem {
  title: string;
  period: string;
  roleOrOutcome: string;
  stats: string;
}

export const PROFILE = {
  name: "Jethro Oluwaseun Jerry",
  brand: "King Jethro",
  handle: "@kingjethro999",
  tagline:
    "Full-stack systems, fintech, AI models, and security built cleanly.",
  role: "Full-Stack Engineer & CTO | AI, Fintech, React & Go",
  shortBio:
    "Full-stack engineer and technical lead building fintech systems, Go microservices, open-weight AI models, developer CLIs, and verified security disclosures.",
  fullBio:
    "I build full-stack web and mobile products, Go backend microservices, developer tooling, open-weight language models, and verified security disclosures on HackerOne and Bugcrowd. My work includes CTO leadership at Swift AI Recruit and 7EVEN Corp, fintech and WIZZY AI engineering at WITTY Technology Limited across crypto, arbitrage, USDC payments, and digital dollar flows, lecturing React.js and React Native at Lincoln University College (2025-2026), and captaining championship football and volleyball teams.",
  location: "Abuja, Federal Capital Territory, Nigeria | Remote Worldwide",
  timezone: "WAT (UTC+1) | Remote Worldwide",
  email: "jethrojerrybj@gmail.com",
  phone: "+234 907 724 9922",
  phoneHref: "tel:+2349077249922",
  whatsapp: "https://api.whatsapp.com/send?phone=+2349077249922",
  resumeUrl: "/King-Jethro-Jerry-CV-Updated.pdf",
  portfolioUrl: "https://jethroportfolio.vercel.app",
  huggingfaceUrl: "https://huggingface.co/KingJet999",
};

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/kingjethro999" },
  { name: "Hugging Face", href: "https://huggingface.co/KingJet999" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/king-jethro-jerry/" },
  { name: "X (Twitter)", href: "https://x.com/IamKingJethro" },
  {
    name: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=+2349077249922",
  },
  {
    name: "GitHub Sponsors",
    href: "https://github.com/sponsors/kingjethro999",
  },
];

export const HF_MODELS: HFModelItem[] = [
  {
    id: "KingJet999/Moxie0.2-14B-T4-preview",
    name: "Moxie 0.2 (14B T4 Preview)",
    baseModel: "Qwen3-14B",
    downloadsCount: 357,
    downloadsLabel: "357 monthly downloads (as of Dec 28, 2026)",
    summary:
      "14B parameter open-weight research model fine-tuned on Qwen3-14B under Apache-2.0, achieving 91/117 on a custom educational reasoning and synthesis evaluation suite with GGUF and Ollama artifacts.",
    highlights: [
      "Qwen3-14B base",
      "91/117 internal eval",
      "GGUF & Ollama ready",
      "Apache-2.0",
    ],
    url: "https://huggingface.co/KingJet999/Moxie0.2-14B-T4-preview",
  },
  {
    id: "KingJet999/Moxie0.1",
    name: "Moxie 0.1 (7B Coder Fine-Tune)",
    baseModel: "Qwen2.5-Coder-7B-Instruct",
    downloadsCount: 267,
    downloadsLabel: "267 downloads in the last 30 days (as of Dec 28, 2026)",
    summary:
      "First public Moxie release fine-tuned from Qwen2.5-Coder-7B-Instruct for structured code explanation, curriculum guidance, and notebook study workflows.",
    highlights: [
      "Qwen2.5-Coder-7B",
      "Curriculum & Code",
      "Open Weights",
      "Hugging Face",
    ],
    url: "https://huggingface.co/KingJet999/Moxie0.1",
  },
];

export const BUG_BOUNTY_FINDINGS: BugBountyFindingItem[] = [
  {
    company: "Mercado Libre",
    platform: "HackerOne",
    severitySummary: "2 Critical",
    criticalCount: 2,
    mediumCount: 0,
    lowCount: 0,
    logo: "/img/bounty/mercadolibre.svg",
    notes:
      "Two valid Critical-severity vulnerability reports submitted and accepted via HackerOne.",
  },
  {
    company: "Arc.io",
    platform: "Bugcrowd",
    severitySummary: "1 Critical, 1 Medium",
    criticalCount: 1,
    mediumCount: 1,
    lowCount: 0,
    logo: "/img/bounty/Arcio.webp",
    notes:
      "Identified and responsibly disclosed one Critical and one Medium severity issue.",
  },
  {
    company: "PayPal",
    platform: "HackerOne",
    severitySummary: "1 Medium",
    criticalCount: 0,
    mediumCount: 1,
    lowCount: 0,
    logo: "/img/bounty/paypal.svg",
    notes:
      "Valid Medium-severity security finding accepted through PayPal bug bounty triage.",
  },
  {
    company: "Supabase",
    platform: "H1 & Bugcrowd",
    severitySummary: "1 Medium, 2 Low",
    criticalCount: 0,
    mediumCount: 1,
    lowCount: 2,
    logo: "/img/tech-icons/official/supabase.svg",
    notes:
      "Three valid vulnerability disclosures accepted across infrastructure and API surfaces.",
  },
];

export const TEACHING_STORY = {
  role: "Student Lecturer (2025-2026)",
  institution:
    "Lincoln College of Science Management and Technology (University), Abuja",
  period: "Nov 2025 - Jun 2026",
  studentsTaught: "70+",
  passRate: "88%",
  gradeRange: "C+ to A",
  intakes: 3,
  cadence: "3-hour sessions, 3 times a week across 2 semesters",
  narrative:
    "When our Head of Department left, Lincoln University College Abuja needed an instructor for React.js and React Native within the software engineering curriculum, and appointed me as Student Lecturer. My final-year schedule split project work and industrial training across two semesters, giving me room to run three-hour practical classes three times a week across three student intakes. Across 70+ students taught, classes achieved an 88% pass rate (grades C+ to A), and several graduates have since transitioned into software development work.",
};

export const ATHLETICS_AND_LEADERSHIP: AthleticsHighlightItem[] = [
  {
    title: "Football Academy U-15 Captain & U-19 Finalist",
    period: "Nov 2022",
    roleOrOutcome: "Champions (U-15) & Runners-Up (U-19)",
    stats:
      "7 assists and 1 goal in 3 games; converted the winning penalty in the 5-3 final shootout after a 1-1 draw. Also played up with the under-19 squad (2-1 final defeat).",
  },
  {
    title: "CSE Overall Inter-Departmental Sports Week Champion (2x)",
    period: "July 2024 & July 2025",
    roleOrOutcome: "Back-to-Back Overall Trophy Winner",
    stats:
      "Helped Computer Software Engineering lift two consecutive overall Sports Week championships: football in July 2024, then sweeping both football and volleyball in July 2025.",
  },
  {
    title: "Within-Department Semester Competition Winner (2x)",
    period: "2nd & 3rd Semesters",
    roleOrOutcome: "2x Class Champion",
    stats:
      "Outplayed every other semester cohort twice running. Recorded 3 goals and 4 assists from centre back during the second-semester title run.",
  },
  {
    title: "Abuja vs Keffi Cross-Campus Football Champion",
    period: "Inter-Campus",
    roleOrOutcome: "Starting Left Back (Winners)",
    stats:
      "Anchored the left flank as starting left back for the Abuja campus side in our win over Keffi campus.",
  },
  {
    title: "College Bloodstrike Mobile Esports Tournament",
    period: "Sports Week",
    roleOrOutcome: "Runner-Up (2nd Place)",
    stats:
      "Finished runner-up in college mobile competition, adding key points toward Computer Software Engineering's overall Sports Week title.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "witty-fintech-wizzy-ai",
    title: "WITTY Fintech & WIZZY AI",
    category: "Full-Stack Web",
    monogram: "WITTY",
    year: "Feb 2026 - Sep 2026",
    role: "AI Developer & Frontend Developer (Web and Mobile)",
    status: "Production Fintech Platform",
    description:
      "Multi-currency fintech, crypto, USDC payment, arbitrage, predictive trading, and WIZZY AI platform with Go microservices and Python liveness verification.",
    summary:
      "Production fintech web and mobile interfaces paired with Go backend microservices, dual-provider KYC sync, PDF statement exports, and WIZZY AI conversational workflows.",
    tags: ["Go", "React", "TypeScript", "Python", "Microservices", "USDC"],
    problem:
      "Cross-border crypto, arbitrage, predictive trading, and digital dollar rails required unified customer interfaces across web and mobile alongside strict KYC synchronization between two upstream identity providers.",
    solution:
      "Built responsive React and TypeScript interfaces wired to real-time quote and transaction APIs, contributed Go backend microservices for transfers and USDC payments, resolved dual-provider KYC sync gaps, and engineered a Python liveness-detection verification flow.",
    architecture: [
      "Customer web and mobile interfaces consuming quote, order book, arbitrage, and transfer REST endpoints",
      "Go backend microservices coordinating live exchange rates, USDC payments, and digital dollar ledger workflows",
      "Dual-provider KYC synchronization pipeline guaranteeing identity payloads reach both verification backends",
      "Python liveness-detection engine with guided camera UX, submission hardening, and backend PDF transaction export",
    ],
    highlights: [
      "Fixed production KYC synchronization bug bridging digital dollar and local verification providers",
      "Trained and shipped Python liveness detection for user onboarding with clearer capture prompts",
      "Designed and implemented backend transaction PDF export plus WhatsApp AI assistant prompt workflows",
    ],
    metrics: [
      { label: "Tenure", value: "Feb - Sep 2026" },
      { label: "Stack", value: "Go + React + Python" },
      { label: "Focus", value: "USDC & Arbitrage" },
    ],
    featured: true,
  },
  {
    slug: "moxie-learn",
    title: "Moxie Learn & Moxie Models",
    category: "AI & Models",
    image: "/img/projects/moxie.webp",
    year: "2025 - 2026",
    role: "AI Researcher & Full-Stack Engineer",
    status: "Live Open-Weight Models",
    description:
      "AI-native field notebook and research ecosystem backed by custom fine-tuned open-weight models (Moxie0.1 with 267 downloads in the last 30 days and Moxie0.2-14B-T4-preview with 357 monthly downloads as of Dec 28, 2026).",
    summary:
      "Interactive study notebook paired with two Apache-2.0 open-weight language models fine-tuned on Qwen2.5-Coder-7B and Qwen3-14B and distributed via Hugging Face.",
    tags: ["Next.js", "Qwen3-14B", "PyTorch", "Hugging Face", "GGUF"],
    problem:
      "Students and self-taught engineers needed offline-capable, open-weight reasoning models tuned for structured curriculum synthesis instead of generic chat boilerplate.",
    solution:
      "Curated synthetic and technical reasoning datasets, fine-tuned Moxie0.1 (7B) and Moxie0.2-14B-T4-preview (14B) with quantized GGUF/Ollama builds, and paired them with the Moxie Learn web workspace.",
    architecture: [
      "LoRA / SFT fine-tuning pipeline in PyTorch targeting Qwen2.5-Coder-7B and Qwen3-14B backbones",
      "Automated internal benchmark suite covering 117 structured reasoning and curriculum tasks (91/117 verified)",
      "Quantized GGUF exports tested for local Ollama execution alongside Hugging Face model cards",
      "Next.js workspace UI for structured study notes, active recall prompts, and session tracking",
    ],
    highlights: [
      "357 monthly downloads on Moxie0.2-14B-T4-preview and 267 downloads in the last 30 days on Moxie0.1 as of Dec 28, 2026",
      "Scored 91/117 on custom educational reasoning and synthesis evaluation suite",
      "Permissive Apache-2.0 open weights runnable locally via GGUF and Ollama",
    ],
    metrics: [
      { label: "Moxie0.2 Downloads", value: "357 / month" },
      { label: "Moxie0.1 Downloads", value: "267 / last 30 days" },
      { label: "Eval Score", value: "91 / 117" },
    ],
    liveUrl: "https://huggingface.co/KingJet999/Moxie0.2-14B-T4-preview",
    repoUrl: "https://github.com/kingjethro999/moxielearn",
    secondaryUrl: {
      label: "Moxie 0.1 on HF",
      href: "https://huggingface.co/KingJet999/Moxie0.1",
    },
    featured: true,
  },
  {
    slug: "prompt-dock",
    title: "Prompt Dock",
    category: "AI & Models",
    image: "/img/projects/prompt-dock.webp",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    status: "Live Production App",
    description:
      "Local-first AI prompt workspace supporting NVIDIA and Groq providers with configurable fallback, token validation, and isolated user API key handling.",
    summary:
      "Full-stack Next.js and PostgreSQL prompt library and multi-provider workspace with configurable NVIDIA/Groq fallback and strict API key isolation.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "NVIDIA",
      "Groq",
      "Gemini API",
    ],
    problem:
      "Developers iterating across prompts lose track of revisions, hit single-provider rate limits, and risk leaking user-supplied keys across shared server state.",
    solution:
      "Engineered a local-first workspace with PostgreSQL persistence, dual NVIDIA and Groq inference routing with automatic fallback, and test suites verifying auth, structured output contracts, token ceilings, and key isolation.",
    architecture: [
      "Next.js App Router frontend with keyboard-driven prompt versioning, tagging, and diff presets",
      "Multi-provider inference adapter supporting NVIDIA NIM and Groq with configurable fallback rules",
      "PostgreSQL persistence layer for shared workspaces alongside zero-leak client API key scoping",
      "Automated test suite asserting provider auth errors, token limits, structured JSON schema, and fallback triggers",
    ],
    highlights: [
      "Deterministic provider fallback between NVIDIA and Groq when upstream quotas or latency degrade",
      "Strict isolation verifying user-supplied API keys never leak across requests or tenants",
      "Live web deployment hosted at thepromptdock.vercel.app",
    ],
    metrics: [
      { label: "Providers", value: "NVIDIA + Groq" },
      { label: "Persistence", value: "PostgreSQL" },
      { label: "Key Security", value: "Isolated" },
    ],
    liveUrl: "https://thepromptdock.vercel.app",
    repoUrl: "https://github.com/kingjethro999/promptdock",
    featured: true,
  },
  {
    slug: "goo-cli",
    title: "GOO CLI",
    category: "Developer Tools",
    monogram: "GOO",
    year: "2026",
    role: "Author & Systems Engineer",
    status: "Open Source Go CLI",
    description:
      "Terminal-first agentic AI coding assistant written in Go with HTTP and stdio MCP integrations, SQLite memory, and bounded goroutine concurrency.",
    summary:
      "Go terminal coding agent combining HTTP/stdio MCP servers, SQLite session memory, bounded goroutine task execution, and GoReleaser CI/CD automation.",
    tags: ["Go", "JSON-RPC", "SQLite", "MCP", "GitHub Actions", "CLI"],
    problem:
      "Terminal AI tools frequently block on sequential requests, drop session context across restarts, and lack hard timeout or concurrency bounds around tool calls.",
    solution:
      "Built GOO in Go around JSON-RPC MCP transport (both HTTP and stdio), persistent SQLite memory, bounded worker pools using goroutines/channels/WaitGroups with cancellation contexts, and automated multi-target binary releases.",
    architecture: [
      "Dual HTTP and stdio Model Context Protocol (MCP) client/server bridge over JSON-RPC",
      "Persistent SQLite backing store retaining tool telemetry, project context, and recall history",
      "Bounded concurrent task executor built with goroutines, buffered channels, WaitGroups, and context timeouts",
      "GitHub Actions CI/CD workflow running GoReleaser for reproducible tagged cross-platform binaries",
    ],
    highlights: [
      "Zero external runtime dependencies via single compiled Go binary distributed via GoReleaser",
      "Strict per-request HTTP timeouts and cancellation contexts prevent runaway agent stalls",
      "Supports external MCP tools seamlessly alongside native filesystem and shell gates",
    ],
    metrics: [
      { label: "Runtime", value: "Go Binary" },
      { label: "Memory", value: "SQLite" },
      { label: "Transport", value: "HTTP + stdio MCP" },
    ],
    repoUrl: "https://github.com/kingjethro999/goo",
    featured: true,
  },
  {
    slug: "hauntview",
    title: "HauntView",
    category: "Security & Testing",
    image: "/img/projects/hauntview.webp",
    year: "2026",
    role: "Author & Quality Engineer",
    status: "Open Source Engine",
    description:
      "Deterministic web verification and visual regression engine running 25 browser fault, layout, contrast, and WCAG audits with pixel diffs and MCP integration.",
    summary:
      "Playwright-based automated web audit and visual regression suite executing 25 deterministic fault, WCAG contrast, overflow, and console/network gates.",
    tags: ["TypeScript", "Playwright", "WCAG", "MCP"],
    problem:
      "AI-generated and fast-moving web frontends frequently ship silent hydration bugs, clipped text, broken images, contrast regressions, and horizontal scrollbars.",
    solution:
      "Created HauntView to drive headless Chromium across desktop and mobile viewports, executing 25 deterministic audit checks and surfacing pixel-level regression screenshots alongside MCP server bindings.",
    architecture: [
      "Playwright headless browser runner orchestrating multi-viewport checks (mobile, tablet, desktop)",
      "25 deterministic fault checks covering console errors, 4xx/5xx network calls, contrast ratios, and overflow",
      "Pixel-diff screenshot comparator with configurable noise thresholds",
      "Model Context Protocol interface allowing coding agents to self-verify live builds",
    ],
    highlights: [
      "Catches broken WebP/SVG assets, clipped headings, and mobile overflow before deployment",
      "Supports both CLI inspection and automated MCP agent invocation",
      "Written in strict TypeScript with modular audit rule composition",
    ],
    metrics: [
      { label: "Audit Checks", value: "25 Rites" },
      { label: "Engine", value: "Playwright" },
      { label: "Protocol", value: "CLI + MCP" },
    ],
    repoUrl: "https://github.com/kingjethro999/hauntview",
    featured: true,
  },
  {
    slug: "zelthia",
    title: "Zelthia",
    category: "AI & Models",
    image: "/img/projects/zelthia.webp",
    year: "2026",
    role: "Full-Stack & AI Engineer",
    status: "Live Web Platform",
    description:
      "AI health companion and clinical data navigator backed by structured FDA drug label datasets and accessible patient triage workflows.",
    summary:
      "Accessible healthcare information platform indexing FDA drug labeling data alongside structured symptom triage and clear medication guidance.",
    tags: ["Next.js", "TypeScript", "FDA Data", "AI"],
    problem:
      "Raw FDA medication leaflets are dense and difficult for patients to parse quickly when checking contraindications, dosages, and warnings.",
    solution:
      "Built Zelthia in Next.js and TypeScript to normalize structured FDA drug label fields and pair them with clear, accessible AI-assisted explanations.",
    architecture: [
      "Next.js App Router interface designed around high-contrast readable typography",
      "Structured FDA dataset indexing dosage warnings, active ingredients, and interactions",
      "Guardrailed triage prompt layer keeping citations grounded in verified drug labels",
    ],
    highlights: [
      "Clear medication lookup backed by structured FDA drug records",
      "Responsive layout verified across desktop and mobile viewports",
      "Live deployment at zelthia.vercel.app",
    ],
    liveUrl: "https://zelthia.vercel.app",
    repoUrl: "https://github.com/kingjethro999/zelthia",
    featured: true,
  },
  {
    slug: "hermes-7even-corp",
    title: "Hermes AI Pipeline (7EVEN Corp)",
    category: "AI & Models",
    monogram: "HERMES",
    year: "May 2026 - Jun 2026",
    role: "CTO & DevOps Engineer (Freelance)",
    status: "Production Agency Workflow",
    description:
      "AI image and video generation pipeline integrated into 7EVEN Corp marketing operations with mandatory human review before publication.",
    summary:
      "Technical strategy, DevOps orchestration, and third-party generative media integrations built for 7EVEN Corp marketing production.",
    tags: ["AI Media", "DevOps", "Automation", "CTO"],
    problem:
      "Marketing production required faster turnaround for visual assets without allowing unreviewed AI outputs to publish directly to client channels.",
    solution:
      "Directed architecture as CTO and DevOps lead, connecting external AI image and video APIs into the Hermes workflow behind an explicit pre-publication approval gate.",
    architecture: [
      "API pipeline integrating third-party AI image and video generation providers",
      "Staged asset queue enforcing human editorial sign-off prior to release",
      "Infrastructure and deployment automation managed under CTO oversight",
    ],
    highlights: [
      "Balanced generative production speed with mandatory human quality assurance",
      "Delivered end-to-end technical strategy and DevOps workflows for 7EVEN Corp",
    ],
    metrics: [
      { label: "Role", value: "CTO & DevOps" },
      { label: "Workflow", value: "Human-in-Loop" },
    ],
  },
  {
    slug: "zyrk",
    title: "Zyrk Package Manager",
    category: "Systems & Native",
    monogram: "ZYRK",
    year: "2026",
    role: "Author & Systems Engineer",
    status: "Open Source Systems Tool",
    description:
      "Storage-efficient Node.js package manager engineered with a shared content-addressable store, filesystem links, and Vitest verification suites.",
    summary:
      "Content-addressable Node.js dependency installer eliminating duplicate node_modules storage via hardlinks/symlinks and automated Vitest security/recovery tests.",
    tags: ["Node.js", "TypeScript", "CAS", "Vitest", "CLI"],
    problem:
      "Traditional Node.js projects duplicate identical dependencies across repositories, slowing installs and wasting gigabytes of disk space.",
    solution:
      "Built Zyrk in TypeScript and Node.js with a global content-addressable store (CAS) linking packages into workspaces, validated by Vitest suites for graph resolution, install recovery, and network security.",
    architecture: [
      "Global content-addressable package store deduplicating tarballs across projects",
      "Deterministic hardlink/symlink workspace materializer compatible with Node module resolution",
      "Vitest test runner verifying dependency graph resolution, interrupted install recovery, and registry URL safety",
    ],
    highlights: [
      "Verified shared CAS storage layout and safe filesystem link recovery",
      "Comprehensive automated Vitest coverage over resolver edge cases and network checks",
    ],
    metrics: [
      { label: "Store", value: "Content-Addressable" },
      { label: "Test Suite", value: "Vitest" },
    ],
    repoUrl: "https://github.com/kingjethro999/zyrk",
    featured: true,
  },
  {
    slug: "dev-marketplace",
    title: "Dev Marketplace",
    category: "Developer Tools",
    monogram: "216+ Skills",
    year: "2026",
    role: "Creator & Maintainer",
    status: "Open Source CLI Registry",
    description:
      "Curated CLI marketplace shipping 216+ agent skills, LSP integrations, and engineering workflows installable in one command via npx dev-marketplace.",
    summary:
      "One-command CLI registry distributing over 216 engineering skills, verification checklists, and LSP presets across coding agents.",
    tags: ["CLI", "Agent Skills", "LSP", "TypeScript"],
    problem:
      "Engineering teams reinvent prompts, checklists, and agent skill instructions across repositories with no standard versioned distribution CLI.",
    solution:
      "Created an npm-executable catalog CLI enabling selective discovery and one-line installation of modular agent skills and language server integrations.",
    architecture: [
      "Indexed JSON/Markdown skill manifest covering 216+ engineering workflows",
      "Zero-config npx CLI supporting workspace and global agent directory targets",
      "Built-in validation checks ensuring clean skill frontmatter and folder structure",
    ],
    highlights: [
      "216+ reusable skills spanning frontend, backend, testing, security, and documentation",
      "Instant one-command setup via npx dev-marketplace",
    ],
    metrics: [
      { label: "Catalog Size", value: "216+ Skills" },
      { label: "Install", value: "npx CLI" },
    ],
    repoUrl: "https://github.com/kingjethro999/dev-marketplace",
    featured: true,
  },
  {
    slug: "sayn-lang",
    title: "Sayn Programming Language",
    category: "Systems & Native",
    monogram: "SAYN",
    year: "2026",
    role: "Language Designer & Compiler Engineer",
    status: "Active Research Language",
    description:
      "AI-native, instruction-first systems programming language written in Rust, designed for explicit control flow and verifiable tool execution.",
    summary:
      "Experimental instruction-first programming language implemented in Rust to make control flow and external side effects explicit for human and AI readers alike.",
    tags: ["Rust", "Compiler", "Language Design", "Systems"],
    problem:
      "Implicit control flow and hidden side effects in general-purpose languages make automated verification and safe AI code generation brittle.",
    solution:
      "Designing and implementing Sayn's lexer, parser, AST, and execution model in Rust with explicit instruction syntax and deterministic tool boundaries.",
    architecture: [
      "Hand-crafted Rust lexer, recursive-descent parser, and typed AST representation",
      "Instruction-first block semantics separating pure computation from external capability calls",
      "Diagnostic reporting engineered for clear compiler error messages",
    ],
    highlights: [
      "Written end-to-end in memory-safe Rust",
      "Prioritizes inspectable control flow over syntactic ambiguity",
    ],
    repoUrl: "https://github.com/kingjethro999/sayn",
    featured: true,
  },
  {
    slug: "unixsr",
    title: "unixsr (usr)",
    category: "Developer Tools",
    monogram: "USR",
    year: "2026",
    role: "Library Author",
    status: "Dual Runtime Package",
    description:
      "Dual JavaScript and Python HTTP client library pairing Axios semantics with classic Unix pipeline verbs (unixsr / usr).",
    summary:
      "Unified HTTP client ergonomic across both JavaScript/TypeScript and Python ecosystems with composable Unix-inspired verb pipelines.",
    tags: ["TypeScript", "Python", "HTTP Client", "RESTful APIs"],
    problem:
      "Polyglot teams switching between Python and TypeScript backends juggle completely different HTTP client conventions for retries, interceptors, and streaming.",
    solution:
      "Implemented a parallel API surface in TypeScript and Python modeling requests as concise Unix-style verb pipelines while retaining familiar Axios ergonomics.",
    architecture: [
      "Symmetrical TypeScript and Python packages sharing identical verb naming and defaults",
      "Interceptor pipeline for auth injection, timeout enforcement, and structured JSON decoding",
      "Published documentation portal explaining cross-language migration patterns",
    ],
    highlights: [
      "Identical mental model across Node/Browser JS and Python services",
      "Live documentation hosted at unix-gules.vercel.app",
    ],
    liveUrl: "https://unix-gules.vercel.app",
    repoUrl: "https://github.com/kingjethro999/usr",
    featured: true,
  },
  {
    slug: "dark-launcher",
    title: "D.A.R.K",
    category: "Systems & Native",
    monogram: "D.A.R.K",
    year: "2025 - 2026",
    role: "Android & Kotlin Engineer",
    status: "Open Source Android App",
    description:
      "Developers' Adaptive Responsive Kernel: pure OLED-black, text-only Android launcher with an embedded command terminal written in Kotlin.",
    summary:
      "Zero-bloat OLED Android home replacement in Kotlin featuring fuzzy app launching and an integrated shell command workflow.",
    tags: ["Kotlin", "Android", "Terminal"],
    problem:
      "Standard Android launchers encourage passive icon scrolling and waste OLED battery life on bright decorative widgets.",
    solution:
      "Built a pure #000000 text-first launcher in Kotlin giving developers instant keyboard-first app lookup and quick embedded shell utilities.",
    architecture: [
      "Native Kotlin Android launcher replacing grid icons with crisp typographic command rows",
      "Embedded terminal command dispatcher and fuzzy application resolver",
      "True black OLED palette engineered for minimal battery draw",
    ],
    highlights: [
      "Zero visual distraction with immediate typographic app launch",
      "Project documentation published at d-a-r-k.vercel.app",
    ],
    liveUrl: "https://d-a-r-k.vercel.app",
    repoUrl: "https://github.com/kingjethro999/D.A.R.K",
    featured: true,
  },
  {
    slug: "dev-space",
    title: "Dev Space",
    category: "Full-Stack Web",
    image: "/img/projects/dev-space.webp",
    year: "2025",
    role: "Full-Stack Engineer",
    status: "Live Platform",
    description:
      "Collaborative developer community platform unifying project drops, technical discussions, real-time feeds, GitHub sync, and direct messaging.",
    summary:
      "Real-time engineering community built with Next.js, TypeScript, Tailwind CSS, and Firebase for sharing shipped builds and collaborating live.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
    problem:
      "Early-stage builders lacked a focused space to share working prototypes, sync GitHub updates, and discuss implementation tradeoffs without social noise.",
    solution:
      "Built Dev Space with real-time Firebase feeds, project release cards, GitHub metadata sync, and responsive direct messaging.",
    architecture: [
      "Next.js App Router application styled with Tailwind CSS design tokens",
      "Firebase authentication, real-time Firestore collections, and push notifications",
      "GitHub profile and repository linking for verified project drops",
    ],
    highlights: [
      "Real-time community feed and direct chat messaging",
      "Deployed live at the-dev-space.vercel.app",
    ],
    liveUrl: "https://the-dev-space.vercel.app",
    repoUrl: "https://github.com/kingjethro999/Dev-Space",
    featured: true,
  },
  {
    slug: "ignite-dsl",
    title: "Ignite DSL",
    category: "Developer Tools",
    image: "/img/projects/ignite.webp",
    year: "2025",
    role: "Creator & Tooling Engineer",
    status: "Open Source DSL & CLI",
    description:
      "Custom TypeScript React Native DSL with .ignite components and folder routing running on Expo Go (+67% developer setup speed).",
    summary:
      "Developer-ergonomic React Native CLI and .ignite syntax transpiler targeting Expo Go folder routing to eliminate boilerplate screen wiring.",
    tags: ["TypeScript", "React Native", "Expo", "CLI"],
    problem:
      "Setting up React Native navigation stacks, screen templates, and folder routing repeatedly slows mobile prototyping and student onboarding.",
    solution:
      "Engineered the Ignite compiler CLI translating concise .ignite files and directory structure straight into clean Expo Router React Native modules.",
    architecture: [
      "TypeScript CLI scaffolding and file-watcher transpiler for .ignite component syntax",
      "Convention-over-configuration folder routing mapped directly onto Expo Go",
      "Documentation site hosted on Next.js at ignitedocs.vercel.app",
    ],
    highlights: [
      "Measured +67% faster initial project setup and screen scaffolding",
      "Used to simplify mobile concepts alongside React Native instruction",
    ],
    liveUrl: "https://ignitedocs.vercel.app",
    repoUrl: "https://github.com/kingjethro999/Ignite",
  },
  {
    slug: "figma-mcp",
    title: "Figma MCP",
    category: "Developer Tools",
    image: "/img/projects/figma-mcp.webp",
    year: "2025",
    role: "Systems & Integration Engineer",
    status: "Open Source MCP Server",
    description:
      "Model Context Protocol server streaming live Figma design tokens and node trees straight into code generation workflows.",
    summary:
      "TypeScript MCP server exposing Figma frames, spacing, colors, and component hierarchies directly to AI coding agents.",
    tags: ["TypeScript", "Node.js", "Figma", "MCP"],
    problem:
      "Coding assistants guess CSS spacing and palette values when translating static screenshots instead of reading exact Figma file measurements.",
    solution:
      "Built a Node.js and TypeScript MCP server querying the Figma REST API and normalizing layout trees and style tokens into structured tool responses.",
    architecture: [
      "Model Context Protocol tool handlers typed strictly in TypeScript",
      "Figma node tree walker extracting typography, fills, radii, and auto-layout rules",
      "Companion documentation and playground site deployed on Vercel",
    ],
    highlights: [
      "Bridges design truth directly into coding IDEs without manual token copy-paste",
      "Live companion site at figma-mcp-lilac.vercel.app",
    ],
    liveUrl: "https://figma-mcp-lilac.vercel.app",
    repoUrl: "https://github.com/kingjethro999/figma-mcp",
  },
  {
    slug: "vox-talent",
    title: "VoxTalent",
    category: "AI & Models",
    image: "/img/projects/vox-talent.webp",
    year: "2025",
    role: "Full-Stack AI Engineer",
    status: "Live AI Application",
    description:
      "Voice-first AI resume builder and mock interview engine pairing ATS feedback with low-latency Gemini and ElevenLabs audio synthesis.",
    summary:
      "Interactive career prep platform combining live voice interviews, structured Gemini ATS scoring, and ElevenLabs voice synthesis.",
    tags: ["Next.js", "React", "Gemini API", "ElevenLabs"],
    problem:
      "Written resume checkers fail to prepare candidates for real-time technical and behavioral follow-up questions under time pressure.",
    solution:
      "Paired structured ATS resume parsing via Gemini with conversational voice mock interviews powered by ElevenLabs low-latency audio.",
    architecture: [
      "Next.js & React interactive interview room and live transcript timeline",
      "Gemini API prompt orchestration for role-specific question follow-ups and ATS scoring",
      "ElevenLabs streaming audio integration for realistic interviewer pacing",
    ],
    highlights: [
      "End-to-end voice interview simulation plus actionable ATS resume scoring",
      "Live web deployment at vox-talent.vercel.app",
    ],
    liveUrl: "https://vox-talent.vercel.app",
    repoUrl: "https://github.com/kingjethro999/VoxTalent",
  },
  {
    slug: "swift-ai-recruit",
    title: "Swift AI Recruit",
    category: "Full-Stack Web",
    image: "/img/projects/swift-ai.webp",
    year: "2025",
    role: "CTO & Sole Full-Stack Developer (Contract)",
    status: "Production Hiring Platform",
    description:
      "Job-finding and hiring pipeline led as CTO, delivering frontend UI, backend APIs, database schema, RBAC, Kanban candidate triage, and AI screening.",
    summary:
      "End-to-end recruitment platform similar to Indeed architected and delivered as CTO and sole full-stack developer across frontend, backend APIs, and database design.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Gemini API"],
    problem:
      "Founders needed a complete recruitment platform uniting job discovery for applicants with structured candidate triage for hiring managers on tight startup timelines.",
    solution:
      "Led technology as CTO and built the entire stack in Next.js, TypeScript, Supabase/PostgreSQL, and Gemini AI screening, owning database modeling, RBAC, and deployment.",
    architecture: [
      "Applicant job marketplace alongside employer Kanban pipeline with drag-and-drop triage",
      "PostgreSQL + Supabase Row-Level Security enforcing strict candidate/recruiter access control",
      "Gemini screening module summarizing applicant fit against role criteria",
    ],
    highlights: [
      "Served as CTO and sole full-stack developer responsible for architecture through deployment",
      "Live platform deployed at swift-ai-recruit.vercel.app",
    ],
    metrics: [
      { label: "Leadership", value: "CTO" },
      { label: "Scope", value: "End-to-End" },
    ],
    liveUrl: "https://swift-ai-recruit.vercel.app",
  },
  {
    slug: "aquilla-blog",
    title: "Aquilla Blog & LMS",
    category: "Full-Stack Web",
    image: "/img/projects/aquilla-blog.webp",
    year: "2024 - 2025",
    role: "Full-Stack Developer (Aquilla Cyber)",
    status: "Live Community Platform",
    description:
      "Technical publishing hub and internal Learning Management System built with Express, TypeScript, Mongoose/MongoDB, Next.js, and paginated APIs.",
    summary:
      "Dual publishing platform (AquillaBlog) and internal LMS engineered for Aquilla Cyber using TypeScript, Express, MongoDB, Mongoose, and Next.js.",
    tags: ["TypeScript", "Express", "MongoDB", "Next.js", "PHP", "MySQL"],
    problem:
      "Aquilla Cyber needed both an internal LMS for training cohorts and a fast public technical blog serving 100+ active contributors reliably.",
    solution:
      "Implemented Express and TypeScript controllers, Mongoose schema definitions, full MongoDB CRUD pipelines, cursor/page pagination queries, and responsive web screens.",
    architecture: [
      "Express + TypeScript backend API controllers with validated Mongoose schemas",
      "Paginated query layer keeping long article lists and LMS course catalogs responsive",
      "Publishing hub deployed at aquillablog.vercel.app serving 100+ contributors at 98% uptime",
    ],
    highlights: [
      "98% measured platform uptime across 100+ active technical community members",
      "Delivered both public AquillaBlog and internal LMS modules cleanly",
    ],
    metrics: [
      { label: "Active Users", value: "100+" },
      { label: "Uptime", value: "98%" },
    ],
    liveUrl: "https://aquillablog.vercel.app",
    repoUrl: "https://github.com/kingjethro999/aquillablog",
  },
  {
    slug: "accel-sim",
    title: "Accel_Sim",
    category: "AI & Models",
    monogram: "ACCEL",
    year: "2025 - 2026",
    role: "ML Systems Engineer",
    status: "Open Source Simulator",
    description:
      "CPU-based analytical simulator predicting Transformer inference latency and memory bandwidth bottlenecks across GPU and TPU topologies.",
    summary:
      "Hardware-free Python analytical performance model estimating attention, KV-cache, and matmul bottlenecks prior to cluster provisioning.",
    tags: ["Python", "Transformers", "Systems", "PyTorch"],
    problem:
      "Provisioning large GPU/TPU clusters to empirically measure every transformer batch size, sequence length, and topology variation is expensive.",
    solution:
      "Built an analytical compute-vs-memory roofline simulator running entirely on CPU in Python to pinpoint arithmetic intensity and HBM bandwidth limits early.",
    architecture: [
      "Configurable hardware topology definitions modeling FLOP/s and memory bandwidth ceilings",
      "Transformer layer estimator breaking down prefill vs decode KV-cache pressure",
      "Fast CLI output comparing bottleneck shifts across quantization precisions",
    ],
    highlights: [
      "Predicts inference memory walls without renting GPU nodes",
      "Clean open-source Python codebase for rapid experiment iteration",
    ],
    repoUrl: "https://github.com/kingjethro999/Accel_Sim",
  },
  {
    slug: "3d-viewre",
    title: "3d-viewre",
    category: "Full-Stack Web",
    monogram: "3D",
    year: "2025",
    role: "Graphics & Frontend Engineer",
    status: "Open Source Inspector",
    description:
      "In-browser WebGL mesh and topology inspector supporting GLB, GLTF, OBJ, STL, PLY, and FBX geometry assets.",
    summary:
      "Zero-install Three.js and React Three Fiber 3D asset viewer parsing six industry mesh formats with wireframe, bounds, and camera controls.",
    tags: ["Next.js", "Three.js", "React Three Fiber", "WebGL"],
    problem:
      "Developers working with mixed 3D formats (GLB, OBJ, STL, PLY, FBX) rely on heavy desktop suites just to inspect bounding boxes, normals, and meshes.",
    solution:
      "Built an in-browser Next.js and React Three Fiber viewport supporting client-side parsing and clean orbital inspection of 6 mesh formats.",
    architecture: [
      "React Three Fiber scene canvas with adaptive studio lighting and orbit controls",
      "Multi-format Three.js loaders normalizing coordinate scale and center bounds automatically",
      "Zero-upload client-side parsing keeping asset files strictly on device",
    ],
    highlights: [
      "Supports GLB, GLTF, OBJ, STL, PLY, and FBX out of the box",
      "100% browser-local rendering with responsive controls",
    ],
    repoUrl: "https://github.com/kingjethro999/3d-viewre",
  },
  {
    slug: "vex",
    title: "Vex Anonymous Platform",
    category: "Full-Stack Web",
    image: "/img/projects/vex-logo.svg",
    year: "2025",
    role: "Full-Stack Engineer",
    status: "Live Web App",
    description:
      "Zero-registration platform for ephemeral text, audio, and file drops backed by Next.js, Supabase, and Cloudinary.",
    summary:
      "Lightweight zero-signup anonymous drop service for quick text, voice, and file exchange using short share links.",
    tags: ["Next.js", "TypeScript", "Supabase", "Cloudinary"],
    problem:
      "Quick cross-device file, note, and voice-memo handoffs shouldn't force login flows or permanent account clutter.",
    solution:
      "Built Vex on Next.js, TypeScript, Supabase, and Cloudinary with ephemeral links and zero-registration creation.",
    architecture: [
      "Next.js App Router frontend with instant text, audio, and file upload zones",
      "Supabase metadata store paired with Cloudinary media asset delivery",
    ],
    highlights: [
      "Zero account friction for rapid cross-device drops",
      "Hosted live at vex-anonymous.vercel.app",
    ],
    liveUrl: "https://vex-anonymous.vercel.app",
  },
  {
    slug: "vibe-flow",
    title: "Vibe Flow",
    category: "Systems & Native",
    image: "/img/projects/vibe-flow.webp",
    year: "2025",
    role: "Mobile Engineer",
    status: "Launched Mobile Product",
    description:
      "Real-time mobile social client built in React Native, Expo, and Supabase Realtime channels.",
    summary:
      "Cross-platform iOS and Android social mobile client powered by React Native, Expo, and Supabase Realtime subscriptions.",
    tags: ["React Native", "Expo", "Supabase", "TypeScript"],
    problem:
      "Campus communities needed a responsive mobile feed with live updates instead of manual pull-to-refresh delays.",
    solution:
      "Built Vibe Flow on React Native + Expo connected directly to Supabase Realtime presence and broadcast channels.",
    architecture: [
      "Expo & React Native cross-platform UI with gesture navigation",
      "Supabase Postgres + Realtime channels for instant feed synchronization",
    ],
    highlights: [
      "Smooth mobile responsiveness backed by Supabase Realtime",
      "Launch portal live at vibe-flow-launch.vercel.app",
    ],
    liveUrl: "https://vibe-flow-launch.vercel.app",
  },
  {
    slug: "school-management",
    title: "School Management Ecosystem",
    category: "Full-Stack Web",
    image: "/img/projects/school-mgmt.webp",
    year: "2024 - 2025",
    role: "Lead PHP Developer & Scrum Master (PSM I)",
    status: "Campus Production System",
    description:
      "Campus coordination and academic administration portal engineered with PHP, MySQL, and Tailwind CSS.",
    summary:
      "Academic operations, student records, and administrative portal engineered in PHP, MySQL, JavaScript, and Tailwind CSS under Scrum delivery.",
    tags: ["PHP", "MySQL", "JavaScript", "Tailwind CSS"],
    problem:
      "Manual paper-and-spreadsheet tracking across student intakes, grading records, and campus coordination created administrative delays.",
    solution:
      "Designed normalized MySQL schemas and PHP role-based dashboards under Scrum sprints, modernizing academic record workflows.",
    architecture: [
      "Relational MySQL database schema managing students, courses, and assessment grades",
      "Server-rendered PHP controllers paired with Tailwind CSS responsive admin layouts",
    ],
    highlights: [
      "Delivered under Certified Professional Scrum Master I (PSM I) agile cadence",
      "Preview portal live at pageland-three.vercel.app",
    ],
    liveUrl: "https://pageland-three.vercel.app",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { prev: PROJECTS[PROJECTS.length - 1], next: PROJECTS[0] };
  }
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}

export const MORE_DEPLOYMENTS = [
  {
    name: "unixsr Docs & Site",
    url: "https://unix-gules.vercel.app",
    tag: "HTTP Client",
  },
  { name: "The Mines", url: "https://www.themines.space", tag: "Web Platform" },
  {
    name: "AttendScan",
    url: "https://attend-scan-three.vercel.app",
    tag: "QR Attendance",
  },
  {
    name: "LincolnScan",
    url: "https://lincolnscan.vercel.app",
    tag: "Campus Utility",
  },
  { name: "Latestx", url: "https://latestx.vercel.app", tag: "Web App" },
  { name: "StreamHub", url: "https://thestreamhub.vercel.app", tag: "Media" },
  {
    name: "MaskedVoice",
    url: "https://maskedvoice.vercel.app",
    tag: "Audio Tool",
  },
  {
    name: "web-ball",
    url: "https://github.com/kingjethro999/web-ball",
    tag: "Interactive",
  },
  {
    name: "Favour Studio",
    url: "https://favourstudio.vercel.app",
    tag: "Studio Site",
  },
  {
    name: "Mide Fashion",
    url: "https://midefashion.vercel.app",
    tag: "Commerce",
  },
  { name: "7Corp", url: "https://7corp.vercel.app", tag: "Web App" },
  { name: "Weytin", url: "https://weytin.vercel.app", tag: "Web App" },
];

export const TECH_STACK: TechStackItem[] = [
  // 1. Languages
  {
    name: "TypeScript",
    icon: "/img/tech-icons/official/typescript.svg",
    role: "Full-Stack & CLI Tooling",
  },
  {
    name: "JavaScript",
    icon: "/img/tech-icons/official/javascript.svg",
    role: "Web, Node & Extensions",
  },
  {
    name: "Go (Golang)",
    icon: "/img/tech-icons/official/go.svg",
    role: "Fintech Services & GOO CLI",
  },
  {
    name: "Rust",
    icon: "/img/tech-icons/official/rust.svg",
    role: "Sayn Compiler & Systems",
    invertOnDark: true,
  },
  {
    name: "Python",
    icon: "/img/tech-icons/official/python.svg",
    role: "PyTorch, FastAPI & Scrapers",
  },
  {
    name: "Kotlin",
    icon: "/img/tech-icons/official/kotlin.svg",
    role: "Native Android (D.A.R.K)",
  },
  {
    name: "PHP",
    icon: "/img/tech-icons/official/php.svg",
    role: "Academic & Web Portals",
  },
  {
    name: "C#",
    icon: "/img/tech-icons/official/csharp.svg",
    role: "OmniAgent & Extensions",
  },
  {
    name: "C++",
    icon: "/img/tech-icons/official/cplusplus.svg",
    role: "Systems & Native Modules",
  },
  {
    name: "Java",
    icon: "/img/tech-icons/official/java.svg",
    role: "Hybrid & JVM Tooling",
  },
  {
    name: "HTML5",
    icon: "/img/tech-icons/official/html5.svg",
    role: "Semantic Web Markup",
  },
  {
    name: "CSS3",
    icon: "/img/tech-icons/official/css3.svg",
    role: "Responsive Layout Systems",
  },
  {
    name: "Bash",
    icon: "/img/tech-icons/official/bash.svg",
    role: "Shell Automation & Scripts",
    invertOnDark: true,
  },

  // 2. Web & Dev Tools
  {
    name: "Vite",
    icon: "/img/tech-icons/official/vite.svg",
    role: "Fast Web Bundling",
  },
  {
    name: "Docker",
    icon: "/img/tech-icons/official/docker.svg",
    role: "Containerized Services",
  },
  {
    name: "Kubernetes",
    icon: "/img/tech-icons/official/kubernetes.svg",
    role: "Workload Orchestration",
  },
  {
    name: "Linux",
    icon: "/img/tech-icons/official/linux.svg",
    role: "Server & Runtime Environments",
  },
  {
    name: "Git",
    icon: "/img/tech-icons/official/git.svg",
    role: "Version Control & Branching",
  },
  {
    name: "GitHub Actions",
    icon: "/img/tech-icons/official/github-actions.svg",
    role: "CI/CD & GoReleaser",
  },
  {
    name: "pnpm",
    icon: "/img/tech-icons/official/pnpm.svg",
    role: "Workspace Package Manager",
  },
  {
    name: "Turborepo",
    icon: "/img/tech-icons/official/turborepo.svg",
    role: "Monorepo Build Pipelines",
  },
  {
    name: "Drizzle ORM",
    icon: "/img/tech-icons/official/drizzle.svg",
    role: "Type-Safe SQL (Moxie)",
  },
  {
    name: "Mongoose",
    icon: "/img/tech-icons/official/mongoose.svg",
    role: "Typed Mongo Schemas",
  },
  {
    name: "Playwright",
    icon: "/img/tech-icons/official/playwright.svg",
    role: "HauntView & wtt Audits",
  },
  {
    name: "Vitest",
    icon: "/img/tech-icons/official/vitest.svg",
    role: "Zyrk Unit & Safety Tests",
  },
  {
    name: "Jest",
    icon: "/img/tech-icons/official/jest.svg",
    role: "Automated Test Suites",
  },
  {
    name: "ESLint",
    icon: "/img/tech-icons/official/eslint.svg",
    role: "Static Code Quality",
  },
  {
    name: "Prettier",
    icon: "/img/tech-icons/official/prettier.svg",
    role: "Code Formatting Standards",
  },
  {
    name: "Chrome Extensions",
    icon: "/img/tech-icons/official/chrome.svg",
    role: "Manifest V3 Extensions",
  },
  {
    name: "Figma",
    icon: "/img/tech-icons/official/figma.svg",
    role: "Product Interface Design",
  },
  {
    name: "Jupyter",
    icon: "/img/tech-icons/official/jupyter.svg",
    role: "Training & Eval Notebooks",
  },

  // 3. Frameworks & Libraries
  {
    name: "React",
    icon: "/img/tech-icons/official/react.svg",
    role: "UI Systems & Lecturing",
  },
  {
    name: "Next.js",
    icon: "/img/tech-icons/official/nextjs.svg",
    role: "App Router & SSR Apps",
    invertOnDark: true,
  },
  {
    name: "React Native",
    icon: "/img/tech-icons/official/react.svg",
    role: "Cross-Platform Mobile",
  },
  {
    name: "Expo",
    icon: "/img/tech-icons/official/expo.svg",
    role: "Mobile Builds & Ignite DSL",
    invertOnDark: true,
  },
  {
    name: "Tailwind CSS",
    icon: "/img/tech-icons/official/tailwindcss.svg",
    role: "Design Tokens & UI",
  },
  {
    name: "GSAP",
    icon: "/img/tech-icons/official/gsap.svg",
    role: "Scroll & Timeline Motion",
  },
  {
    name: "Three.js",
    icon: "/img/tech-icons/official/threejs.svg",
    role: "3d-viewre & WebGL Scenes",
    invertOnDark: true,
  },
  {
    name: "React Router",
    icon: "/img/tech-icons/official/reactrouter.svg",
    role: "SPA Navigation",
  },
  {
    name: "Redux / Zustand",
    icon: "/img/tech-icons/official/redux.svg",
    role: "Client State Stores",
  },
  {
    name: "Framer Motion",
    icon: "/img/tech-icons/official/framer-motion.svg",
    role: "Interactive UI Motion",
  },
  {
    name: "Node.js",
    icon: "/img/tech-icons/official/nodejs.svg",
    role: "CLIs, Zyrk & APIs",
  },
  {
    name: "Bun",
    icon: "/img/tech-icons/official/bun.svg",
    role: "Fast JS/TS Runtime",
  },
  {
    name: "Express",
    icon: "/img/tech-icons/official/express.svg",
    role: "TypeScript API Backends",
    invertOnDark: true,
  },
  {
    name: "FastAPI",
    icon: "/img/tech-icons/official/fastapi.svg",
    role: "Alignify & AuraCut APIs",
  },
  {
    name: "Django",
    icon: "/img/tech-icons/official/django.svg",
    role: "Campor Marketplace APIs",
    invertOnDark: true,
  },
  {
    name: "Laravel",
    icon: "/img/tech-icons/official/laravel.svg",
    role: "MVC Web Architecture",
  },
  {
    name: "Electron",
    icon: "/img/tech-icons/official/electron.svg",
    role: "Offline Desktop Apps",
  },
  {
    name: "WordPress",
    icon: "/img/tech-icons/official/wordpress.svg",
    role: "Agency Client Sites",
  },
  {
    name: "PyTorch",
    icon: "/img/tech-icons/official/pytorch.svg",
    role: "Fine-Tuning & Accel_Sim",
  },
  {
    name: "GraphQL",
    icon: "/img/tech-icons/official/graphql.svg",
    role: "Typed Query Schemas",
  },
  {
    name: "MCP",
    icon: "/img/tech-icons/official/mcp.svg",
    role: "GOO, Figma & HauntView",
    invertOnDark: true,
  },
  {
    name: "Socket.io",
    icon: "/img/tech-icons/official/socketio.svg",
    role: "Real-Time WebSockets",
    invertOnDark: true,
  },
  {
    name: "Zod",
    icon: "/img/tech-icons/official/zod.svg",
    role: "Schema Validation",
  },

  // 4. Databases & Platforms / Companies
  {
    name: "PostgreSQL",
    icon: "/img/tech-icons/official/postgresql.svg",
    role: "PromptDock, Moxie & Neon",
  },
  {
    name: "MongoDB",
    icon: "/img/tech-icons/official/mongodb.svg",
    role: "Campor & Aquilla DB",
  },
  {
    name: "SQLite",
    icon: "/img/tech-icons/official/sqlite.svg",
    role: "GOO CLI Memory Store",
  },
  {
    name: "MySQL",
    icon: "/img/tech-icons/official/mysql.svg",
    role: "Campus Admin Portals",
  },
  {
    name: "Supabase",
    icon: "/img/tech-icons/official/supabase.svg",
    role: "Auth, Postgres RLS & Security",
  },
  {
    name: "NVIDIA NIM",
    icon: "/img/tech-icons/official/nvidia.svg",
    role: "Inference & Fallbacks",
  },
  {
    name: "Hugging Face",
    icon: "/img/tech-icons/official/huggingface.svg",
    role: "Moxie0.1 & 0.2 Releases",
  },
  {
    name: "Ollama",
    icon: "/img/tech-icons/official/ollama.svg",
    role: "Local GGUF Model Serving",
    invertOnDark: true,
  },
  {
    name: "Google Gemini",
    icon: "/img/tech-icons/official/gemini.svg",
    role: "PromptDock & VoxTalent",
  },
  {
    name: "OpenAI",
    icon: "/img/tech-icons/official/openai.svg",
    role: "Agent & Model APIs",
    invertOnDark: true,
  },
  {
    name: "Firebase",
    icon: "/img/tech-icons/official/firebase.svg",
    role: "Dev Space Live Feeds",
  },
  {
    name: "Cloudinary",
    icon: "/img/tech-icons/official/cloudinary.svg",
    role: "Media Storage & CDN",
  },
  {
    name: "AWS",
    icon: "/img/tech-icons/official/aws.svg",
    role: "Cloud Infrastructure",
  },
  {
    name: "Vercel",
    icon: "/img/tech-icons/official/vercel.svg",
    role: "Production Deployments",
    invertOnDark: true,
  },
];

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    category: "Languages",
    summary: "Strongly typed systems, backend, mobile, and web languages.",
    items: [
      "TypeScript",
      "JavaScript",
      "Go (Golang)",
      "Rust",
      "Python",
      "Kotlin",
      "PHP",
      "C#",
      "C++",
      "Java",
      "HTML5 & CSS3",
      "Bash",
    ],
  },
  {
    category: "Web & Dev Tools",
    summary:
      "Bundlers, containers, ORMs, testing runners, linters, and release tooling.",
    items: [
      "Vite",
      "Docker & Kubernetes",
      "Linux & Git",
      "GitHub Actions & GoReleaser",
      "pnpm & Turborepo",
      "Drizzle ORM & Mongoose",
      "Playwright & Axe-Core WCAG",
      "Vitest & Jest",
      "ESLint & Prettier",
      "Chrome Extensions (MV3)",
      "Figma",
      "Jupyter Notebooks",
    ],
  },
  {
    category: "Frameworks & Libraries",
    summary:
      "Application frameworks, motion engines, 3D graphics, routing, and ML libraries.",
    items: [
      "React.js",
      "Next.js (App Router)",
      "React Native & Expo",
      "Tailwind CSS",
      "GSAP & Lenis",
      "Three.js / React Three Fiber",
      "React Router",
      "Framer Motion",
      "Zustand & Redux",
      "Node.js & Bun",
      "Express & FastAPI",
      "Django & Laravel",
      "Electron & WordPress",
      "PyTorch",
      "GraphQL & Socket.io",
      "Zod Validation",
    ],
  },
  {
    category: "Companies & AI Platforms",
    summary:
      "AI inference providers, open-weight ecosystems, cloud hosts, and bounty programs.",
    items: [
      "Supabase (Postgres & RLS)",
      "NVIDIA NIM",
      "Hugging Face (Qwen3 / Qwen2.5)",
      "Ollama & GGUF",
      "Google Gemini API",
      "OpenAI SDK & Groq",
      "Firebase & Firestore",
      "Vercel",
      "AWS",
      "Cloudinary",
      "HackerOne & Bugcrowd",
      "ElevenLabs & WIZZY AI",
    ],
  },
  {
    category: "Databases & Storage",
    summary: "Relational, embedded, document, and serverless data layers.",
    items: [
      "PostgreSQL & Neon",
      "MongoDB",
      "SQLite (better-sqlite3)",
      "MySQL",
      "Database Schema Design",
    ],
  },
  {
    category: "Systems & Security Architecture",
    summary: "Agent protocols, distributed APIs, verification, and AppSec.",
    items: [
      "Model Context Protocol (MCP)",
      "Go Microservices & REST APIs",
      "JSON-RPC",
      "OWASP AppSec & Bug Bounty",
      "AES-256-GCM Encryption",
      "Python Liveness Detection",
      "Certified PSM I Scrum",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "AI Developer & Frontend Developer (Web and Mobile)",
    company: "WITTY Technology Limited (WITTYTECH-IO)",
    time: "Feb 2026 - Sep 2026",
    employment: "Full-time",
    results: [
      "Contributed to WIZZY AI and customer-facing web and mobile frontends for a fintech platform covering crypto, arbitrage, predictive trading, import/export, USDC payments, and digital dollar asset storage.",
      "Contributed to Go backend APIs and microservices powering live exchange rates, cross-border transfers, USDC flows, arbitrage, and predictive trading systems.",
      "Resolved backend KYC synchronization issues across two identity verification providers supporting digital dollar and local transactions.",
      "Built and trained a Python liveness-detection engine with guided capture prompts, fixed verification submission flows, engineered transaction PDF exports, and authored prompts for an AI WhatsApp assistant.",
    ],
  },
  {
    title: "CTO & DevOps Engineer",
    company: "7EVEN Corp",
    time: "May 2026 - Jun 2026",
    employment: "Freelance",
    results: [
      "Directed technical strategy and DevOps workflows across client and internal AI software engagements as CTO.",
      "Integrated third-party AI image and video generation services into Hermes marketing production pipelines with an explicit pre-publication human review stage.",
    ],
  },
  {
    title: "Student Lecturer - React.js & React Native",
    company:
      "Lincoln College of Science Management and Technology (University)",
    time: "Nov 2025 - Jun 2026",
    employment: "Abuja | Teaching",
    results: [
      "Appointed Student Lecturer to lead React.js and React Native instruction within the software engineering curriculum after our Head of Department departed.",
      "Delivered 3-hour practical classes three times per week across three intakes over two semesters alongside final-year project and industrial training work.",
      "Taught 70+ students across three intakes with an 88% pass rate (grades C+ to A), with graduates moving into practical software development roles.",
    ],
  },
  {
    title: "UI/UX Designer & Backend Developer",
    company: "Campor",
    time: "Dec 2025",
    employment: "Contract",
    results: [
      "Built backend services with Django and MongoDB for a school marketplace platform, designing RESTful APIs, schemas, and connected application screens.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Alignify",
    time: "Sep 2025",
    employment: "Contract",
    results: [
      "Developed the backend of an AI-powered HR system using Python and FastAPI, building and integrating the React frontend.",
    ],
  },
  {
    title: "CTO & Full-Stack Developer",
    company: "Swift AI Recruit",
    time: "2025",
    employment: "Contract",
    results: [
      "Led technology as CTO and sole full-stack developer of a hiring platform similar to Indeed, delivering frontend UI, backend APIs, database schema design, and deployment end to end.",
    ],
  },
  {
    title: "Independent Bug Bounty Security Researcher",
    company: "HackerOne & Bugcrowd",
    time: "2024 - Present",
    employment: "Independent / Remote",
    results: [
      "Reported and verified 2 Critical vulnerabilities in Mercado Libre (HackerOne) and 1 Critical + 1 Medium vulnerability in Arc.io (Bugcrowd).",
      "Disclosed 1 Medium vulnerability in PayPal (HackerOne) and 1 Medium + 2 Low vulnerabilities in Supabase across infrastructure and API targets.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Aquilla Cyber",
    time: "2024 - 2025",
    employment: "Freelance",
    results: [
      "Built AquillaBlog and an internal Learning Management System (LMS), implementing Express + TypeScript controllers, MongoDB CRUD, Mongoose schemas, and paginated API queries.",
    ],
  },
  {
    title: "WordPress Developer",
    company: "IceWebDezignz",
    time: "2021",
    employment: "Kurudu, Abuja",
    results: [
      "Developed WordPress websites for international client engagements, customizing responsive themes, security configurations, and technical SEO baselines.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Undergraduate Degree Program",
    degree: "BSc in Networking and Cybersecurity",
    year: "300 Level | In Progress",
    focus: "Network Security, Distributed Infrastructure & Systems Engineering",
  },
  {
    school: "Lincoln College of Science Management and Technology, Nigeria",
    degree: "National Diploma in Computer Software Engineering",
    year: "Completed",
    focus: "Software Architecture, React/React Native Engineering & Databases",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    cert: "Professional Scrum Master I (PSM I)",
    year: "2024",
    status: "Completed",
  },
  { cert: "CMS Development with WordPress", year: "2021", status: "Completed" },
  { cert: "SEO Optimization Fundamentals", year: "2021", status: "Completed" },
];
