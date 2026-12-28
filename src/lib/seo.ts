import type { Metadata } from "next";
import {
  ATHLETICS_AND_LEADERSHIP,
  BUG_BOUNTY_FINDINGS,
  CERTIFICATIONS,
  EDUCATION,
  HF_MODELS,
  PROFILE,
  PROJECTS,
  SOCIALS,
  TEACHING_STORY,
  type ProjectItem,
} from "@/data/portfolio";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || PROFILE.portfolioUrl
).replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who is Jethro Oluwaseun Jerry (King Jethro)?",
    answer:
      "Jethro Oluwaseun Jerry, known professionally as King Jethro (@kingjethro999), is a Full-Stack Engineer, CTO, AI Researcher, and Bug Bounty Security Researcher based in Abuja, Nigeria and working remotely worldwide. His work spans fintech engineering and WIZZY AI at WITTY Technology Limited, CTO leadership at Swift AI Recruit and 7EVEN Corp, open-weight AI models on Hugging Face, Go/Rust developer tooling, and verified security disclosures on HackerOne and Bugcrowd.",
  },
  {
    question: "What open-weight AI models has King Jethro published?",
    answer:
      "King Jethro publishes open-weight language models under KingJet999 on Hugging Face. Moxie 0.2 (KingJet999/Moxie0.2-14B-T4-preview) is a 14B parameter Apache-2.0 model fine-tuned on Qwen3-14B scoring 91/117 on a custom educational reasoning and synthesis evaluation suite with GGUF and Ollama artifacts and 357 monthly downloads (as of Dec 28, 2026). Moxie 0.1 (KingJet999/Moxie0.1) is a 7B coder fine-tune on Qwen2.5-Coder-7B-Instruct with 267 downloads in the last 30 days (as of Dec 28, 2026).",
  },
  {
    question:
      "What verified security vulnerabilities has King Jethro disclosed?",
    answer:
      "Across HackerOne and Bugcrowd, King Jethro has reported seven verified vulnerability disclosures including three Critical findings: 2 Critical vulnerabilities in Mercado Libre (HackerOne), 1 Critical and 1 Medium vulnerability in Arc.io (Bugcrowd), 1 Medium vulnerability in PayPal (HackerOne), and 1 Medium plus 2 Low vulnerabilities in Supabase across infrastructure and API surfaces.",
  },
  {
    question: "What is King Jethro's primary engineering stack?",
    answer:
      "His production stack covers TypeScript, JavaScript, React.js, Next.js (App Router), React Native, Expo, Kotlin, Go (Golang), Rust, Python (FastAPI, Django, PyTorch), Node.js, Express, PHP/Laravel, PostgreSQL, MongoDB, SQLite, MySQL, Supabase, Firebase, Docker, Kubernetes, AWS, GitHub Actions, Playwright, Model Context Protocol (MCP), and Three.js/WebGL.",
  },
  {
    question:
      "What leadership, CTO, and teaching experience does King Jethro have?",
    answer:
      "He has served as AI Developer & Frontend Developer (Web and Mobile) at WITTY Technology Limited (Feb–Sep 2026) building fintech crypto, arbitrage, USDC, and Go microservice systems; CTO & DevOps Engineer at 7EVEN Corp (May–Jun 2026); and CTO & Sole Full-Stack Developer at Swift AI Recruit (2025). From Nov 2025 to Jun 2026, he served as Student Lecturer for React.js and React Native at Lincoln University College Abuja, teaching 70+ students across 3 intakes with an 88% pass rate (grades C+ to A). He also holds a Professional Scrum Master I (PSM I) certification.",
  },
  {
    question: "How can teams hire or collaborate with King Jethro?",
    answer:
      "Teams worldwide can reach King Jethro (WAT / UTC+1, remote worldwide) via email at jethrojerrybj@gmail.com, phone or WhatsApp at +234 907 724 9922, the portfolio contact form at /contact, or download his full CV at /King-Jethro-Jerry-CV-Updated.pdf.",
  },
];

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildRootGraphJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: [PROFILE.brand, PROFILE.handle, "KingJet999"],
        jobTitle: PROFILE.role,
        description: PROFILE.fullBio,
        url: SITE_URL,
        image: absoluteUrl("/img/avatars/1400x1400_ava-01.webp"),
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Abuja",
          addressRegion: "Federal Capital Territory",
          addressCountry: "NG",
        },
        sameAs: SOCIALS.map((s) => s.href),
        knowsAbout: [
          "Full-Stack Web Engineering",
          "Fintech & USDC Payment Systems",
          "Go Microservices & CLI Tooling",
          "Rust Systems & Compiler Design",
          "Open-Weight LLM Fine-Tuning (Qwen3, PyTorch, GGUF)",
          "Model Context Protocol (MCP)",
          "Offensive Security & Bug Bounty Research",
          "React.js, Next.js & React Native",
          "TypeScript, Python, PostgreSQL & MongoDB",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: TEACHING_STORY.institution,
        },
        hasCredential: [
          ...CERTIFICATIONS.map((c) => ({
            "@type": "EducationalOccupationalCredential",
            name: c.cert,
            dateCreated: c.year,
          })),
          ...EDUCATION.map((e) => ({
            "@type": "EducationalOccupationalCredential",
            name: e.degree,
            recognizedBy: {
              "@type": "EducationalOrganization",
              name: e.school,
            },
          })),
        ],
        award: [
          ...BUG_BOUNTY_FINDINGS.map(
            (b) => `${b.company} (${b.platform}): ${b.severitySummary}`,
          ),
          ...ATHLETICS_AND_LEADERSHIP.map(
            (a) => `${a.title} — ${a.roleOrOutcome}`,
          ),
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: PROFILE.brand,
        alternateName: `${PROFILE.name} Portfolio`,
        url: SITE_URL,
        description: PROFILE.shortBio,
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildWorksCollectionJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Works | King Jethro — Shipped Products & Open Source Systems",
    description:
      "Catalog of shipped AI models, fintech systems, CLI developer tools, security testing engines, and full-stack applications by Jethro Oluwaseun Jerry (King Jethro).",
    url: absoluteUrl("/works"),
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/works/${project.slug}`),
        name: project.title,
        description: project.summary || project.description,
      })),
    },
  };
}

export function buildProjectJsonLd(
  project: ProjectItem,
): Record<string, unknown> {
  const isSource = Boolean(project.repoUrl);
  const imageUrl =
    project.image && !project.image.endsWith(".svg")
      ? absoluteUrl(project.image)
      : absoluteUrl("/opengraph-image");

  return {
    "@context": "https://schema.org",
    "@type": isSource ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.summary || project.description,
    url: absoluteUrl(`/works/${project.slug}`),
    image: imageUrl,
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
    ...(isSource ? { programmingLanguage: project.tags } : {}),
    keywords: project.tags.join(", "),
    dateCreated: project.year,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
  };
}

export function buildContactPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact King Jethro (Jethro Oluwaseun Jerry)",
    description:
      "Contact Jethro Oluwaseun Jerry (King Jethro) for full-stack systems, fintech, AI engineering, CTO leadership, or security research inquiries.",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@id": PERSON_ID,
      contactPoint: {
        "@type": "ContactPoint",
        email: PROFILE.email,
        telephone: PROFILE.phone,
        contactType: "engineering inquiries",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
    },
  };
}

export function buildModelsItemListSummary(): string {
  return HF_MODELS.map((m) => `${m.name} (${m.downloadsLabel})`).join("; ");
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  canonical?: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  canonical,
  keywords,
  image,
  type = "website",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = canonical ?? path;
  const ogImage = image ? absoluteUrl(image) : absoluteUrl("/opengraph-image");

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      url: absoluteUrl(canonicalPath),
      title,
      description,
      siteName: PROFILE.brand,
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@IamKingJethro",
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
