import type { Metadata } from "next";
import React from "react";
import JsonLd from "@/components/seo/JsonLd";
import ResumeViewer from "@/components/other-pages/resume/ResumeViewer";
import { PROFILE } from "@/data/portfolio";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume",
  description:
    "View Jethro Oluwaseun Jerry (King Jethro) full CV inline with zoom controls and direct PDF download.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ])}
      />
      <ResumeViewer pdfUrl={PROFILE.resumeUrl} />
    </>
  );
}
