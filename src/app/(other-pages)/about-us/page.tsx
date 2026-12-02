import type { Metadata } from "next";
import AboutPageContent from "@/components/other-pages/about/AboutPageContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About, Security & Resume",
  description:
    "Engineering background, HackerOne and Bugcrowd vulnerability disclosures, Hugging Face AI models, Student Lecturer record, and athletics history of King Jethro.",
  path: "/about-us",
  canonical: "/about",
  type: "profile",
  noIndex: true,
});

export default function AboutUsPage() {
  return <AboutPageContent />;
}
