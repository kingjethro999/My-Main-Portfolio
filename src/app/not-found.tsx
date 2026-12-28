import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The requested route could not be found on King Jethro's portfolio. Explore shipped works, security research, or get in touch.",
  robots: {
    index: false,
    follow: true,
  },
};

const POPULAR_SLUGS = [
  "witty-fintech-wizzy-ai",
  "moxie-learn",
  "prompt-dock",
  "goo-cli",
];

const TICKER_ITEMS = ["404", "ROUTE NOT FOUND", "KING JETHRO", "SYSTEMS & AI"];

export default function NotFound() {
  const popularProjects = POPULAR_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main id="mxd-page-content" className="mxd-page-content kj-404">
      <div className="kj-404__backdrop" aria-hidden="true" />
      <div className="mxd-container grid-container kj-404__container">
        <div className="kj-404__hero">
          <div className="kj-404__eyebrow">
            <svg
              aria-hidden="true"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M19.6,9.6c0,0-3,0-4,0c-0.4,0-1.8-0.2-1.8-0.2c-0.6-0.1-1.1-0.2-1.6-0.6c-0.5-0.3-0.9-0.8-1.2-1.2 c-0.3-0.4-0.4-0.9-0.5-1.4c0,0-0.1-1.1-0.2-1.5c-0.1-1.1,0-4.4,0-4.4C10.4,0.2,10.2,0,10,0S9.6,0.2,9.6,0.4c0,0,0.1,3.3,0,4.4 c0,0.4-0.2,1.5-0.2,1.5C9.4,6.7,9.2,7.2,9,7.6C8.7,8.1,8.2,8.5,7.8,8.9c-0.5,0.3-1,0.5-1.6,0.6c0,0-1.2,0.1-1.7,0.2 c-1,0.1-4.2,0-4.2,0C0.2,9.6,0,9.8,0,10c0,0.2,0.2,0.4,0.4,0.4c0,0,3.1-0.1,4.2,0c0.4,0,1.7,0.2,1.7,0.2c0.6,0.1,1.1,0.2,1.6,0.6 c0.4,0.3,0.8,0.7,1.1,1.1c0.3,0.5,0.5,1,0.6,1.6c0,0,0.1,1.3,0.2,1.7c0,1,0,4.1,0,4.1c0,0.2,0.2,0.4,0.4,0.4s0.4-0.2,0.4-0.4 c0,0,0-3.1,0-4.1c0-0.4,0.2-1.7,0.2-1.7c0.1-0.6,0.2-1.1,0.6-1.6c0.3-0.4,0.7-0.8,1.1-1.1c0.5-0.3,1-0.5,1.6-0.6 c0,0,1.3-0.1,1.8-0.2c1,0,4,0,4,0c0.2,0,0.4-0.2,0.4-0.4C20,9.8,19.8,9.6,19.6,9.6L19.6,9.6z" />
            </svg>
            <span>HTTP 404 · Route Unresolved</span>
          </div>

          <h1 className="kj-404__heading">
            <span className="kj-404__code">404</span>
            <span className="kj-404__title">{"This route doesn't exist."}</span>
          </h1>

          <p className="kj-404__descr t-large">
            The link may have moved, a project slug may have changed, or the URL
            contains a typo. Jump back to the studio overview or explore shipped
            systems below.
          </p>

          <div className="kj-404__actions">
            <Link
              className="btn btn-default btn-accent slide-right-up"
              href="/"
            >
              <span className="btn-caption">Back to Home</span>
              <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
            </Link>
            <Link
              className="btn btn-default btn-outline slide-right-up"
              href="/works"
            >
              <span className="btn-caption">Explore All Works</span>
              <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
            </Link>
            <Link
              className="btn btn-default btn-outline slide-right-up"
              href="/about"
            >
              <span className="btn-caption">About &amp; Resume</span>
              <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
            </Link>
            <Link
              className="btn btn-default btn-outline slide-right-up"
              href="/contact"
            >
              <span className="btn-caption">Contact</span>
              <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <section
          className="kj-404__destinations"
          aria-labelledby="kj-404-popular-heading"
        >
          <div className="kj-404__destinations-head">
            <h2 id="kj-404-popular-heading" className="t-large t-bright">
              Popular destinations
            </h2>
            <Link href="/works" className="kj-404__all-link t-small">
              View all {PROJECTS.length} case studies{" "}
              <i className="ph-bold ph-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="kj-404__grid">
            {popularProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/works/${project.slug}`}
                className="kj-404__card"
              >
                <div className="kj-404__card-top">
                  <span className="tag tag-default tag-outline">
                    {project.category}
                  </span>
                  <span className="kj-404__card-arrow" aria-hidden="true">
                    <i className="ph-bold ph-arrow-up-right" />
                  </span>
                </div>
                <div className="kj-404__card-body">
                  <h3 className="kj-404__card-title">{project.title}</h3>
                  <p className="t-small t-muted">{project.year}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="kj-404__ticker" aria-hidden="true">
        <div className="kj-404__ticker-track">
          {[0, 1, 2, 3].map((repeatIdx) => (
            <div key={repeatIdx} className="kj-404__ticker-group">
              {TICKER_ITEMS.map((label) => (
                <span
                  key={`${repeatIdx}-${label}`}
                  className="kj-404__ticker-item"
                >
                  <span>{label}</span>
                  <span className="kj-404__ticker-dot">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
