import { renderSocialCard } from "@/lib/ogCard";

export const alt =
  "King Jethro (Jethro Oluwaseun Jerry) — Full-Stack Engineer, CTO, AI & Security Researcher";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderSocialCard();
}
