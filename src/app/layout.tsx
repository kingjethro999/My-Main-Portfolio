import type { Metadata } from "next";
import "../styles/plugins.css";
import "../styles/main.css";
import "../styles/styles.css";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: "King Jethro | Software Engineer, AI & Security Researcher",
  description:
    "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
  icons: {
    icon: "/favicon.svg",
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:wght@300..800&display=swap"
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
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
