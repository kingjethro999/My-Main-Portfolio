import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.brand} — Software Engineer, AI & Security Researcher`,
    short_name: PROFILE.brand,
    description: PROFILE.shortBio,
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f6",
    theme_color: "#1e4d3b",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
