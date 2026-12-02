import type { Metadata } from "next";
import HomeCreativeDesignStudioContent from "@/components/homes/HomeCreativeDesignStudioContent";
import { buildPageMetadata } from "@/lib/seo";

const baseMeta = buildPageMetadata({
  title: "King Jethro | Software Engineer, AI & Security Researcher",
  description:
    "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
  path: "/",
});

export const metadata: Metadata = {
  ...baseMeta,
  title: {
    absolute: "King Jethro | Software Engineer, AI & Security Researcher",
  },
};

export default function HomePage() {
  return <HomeCreativeDesignStudioContent />;
}
