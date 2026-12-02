import type { Metadata } from "next";
import HomeCreativeDesignStudioContent from "@/components/homes/HomeCreativeDesignStudioContent";

export const metadata: Metadata = {
  title: "Studio | King Jethro - Software Engineer, AI & Security Researcher",
  description:
    "Portfolio of Jethro Oluwaseun Jerry (King Jethro): open-weight AI models, developer tooling, full-stack systems, and verified bug bounty research.",
};

export default function HomeCreativeDesignStudioPage() {
  return <HomeCreativeDesignStudioContent />;
}
