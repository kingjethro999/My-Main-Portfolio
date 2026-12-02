import type { Metadata } from "next";
import AboutPageContent from "@/components/other-pages/about/AboutPageContent";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About, Security & Resume",
  description:
    "Engineering background, HackerOne and Bugcrowd vulnerability disclosures, Hugging Face AI models, Student Lecturer record, and athletics history of King Jethro.",
  path: "/about",
  type: "profile",
  keywords: [
    "King Jethro Resume",
    "Jethro Oluwaseun Jerry CV",
    "Bug Bounty Disclosures",
    "HackerOne Mercado Libre",
    "Lincoln University Student Lecturer",
    "Moxie AI Models",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About & Resume", path: "/about" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd()} />
      <AboutPageContent />
    </>
  );
}
