import type { Metadata, Viewport } from "next";
import "../styles/plugins.css";
import "../styles/main.css";
import "../styles/styles.css";
import ClientLayout from "@/components/layout/ClientLayout";
import JsonLd from "@/components/seo/JsonLd";
import { PROFILE } from "@/data/portfolio";
import { SITE_URL, buildRootGraphJsonLd } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f6" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "King Jethro | Software Engineer, AI & Security Researcher",
    template: "%s | King Jethro",
  },
  description:
    "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, fintech systems, and verified bug bounty research.",
  applicationName: PROFILE.brand,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.brand,
  keywords: [
    "King Jethro",
    "Jethro Oluwaseun Jerry",
    "kingjethro999",
    "KingJet999",
    "Full-Stack Engineer",
    "CTO",
    "AI Researcher",
    "Open-Weight LLM",
    "Moxie 0.2",
    "Bug Bounty Researcher",
    "HackerOne",
    "Bugcrowd",
    "Go Microservices",
    "Rust",
    "Next.js",
    "TypeScript",
    "React Native",
    "Abuja Software Engineer",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: PROFILE.brand,
    title: "King Jethro | Software Engineer, AI & Security Researcher",
    description:
      "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "King Jethro (Jethro Oluwaseun Jerry) — Software Engineer, AI & Security Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "King Jethro | Software Engineer, AI & Security Researcher",
    description:
      "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
    creator: "@IamKingJethro",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-touch" suppressHydrationWarning>
      <head>
        <meta
          name="p:domain_verify"
          content="c49203573cabce9c29d59b082768e205"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:wght@300..800&display=swap"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
  try {
    var scheme = localStorage.getItem('color-scheme') || 'light';
    document.documentElement.setAttribute('color-scheme', scheme);
  } catch (e) {}
})();`,
          }}
        />
      </head>
      <body>
        <JsonLd data={buildRootGraphJsonLd()} />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
