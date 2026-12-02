import type { Metadata } from "next";
import HomeCreativeDesignStudioContent from "@/components/homes/HomeCreativeDesignStudioContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Studio Overview",
  description:
    "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
  path: "/home-creative-design-studio",
  canonical: "/",
  noIndex: true,
});

export default function HomeCreativeDesignStudioPage() {
  return <HomeCreativeDesignStudioContent />;
}
