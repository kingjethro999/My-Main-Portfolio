import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedButton from "@/components/animation/AnimatedButton";
import RevealText from "@/components/animation/RevealText";
import Footer2 from "@/components/footers/Footer2";
import JsonLd from "@/components/seo/JsonLd";
import {
  PROFILE,
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/portfolio";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProjectJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectBySlug(id);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: true },
    };
  }
  const ogImage =
    project.image && !project.image.endsWith(".svg")
      ? project.image
      : "/opengraph-image";
  return buildPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.summary || project.description,
    path: `/works/${project.slug}`,
    keywords: [project.title, project.category, ...project.tags],
    image: ogImage,
    type: "article",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectBySlug(id);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const isSvg = Boolean(project.image && project.image.endsWith(".svg"));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Works", path: "/works" },
          { name: project.title, path: `/works/${project.slug}` },
        ])}
      />
      <JsonLd data={buildProjectJsonLd(project)} />
      <main
        id="mxd-page-content"
        className="mxd-page-content inner-page-content"
      >
        {/* Project Headline */}
        <div className="mxd-section mxd-section-inner-headline padding-headline-pre-block">
          <div className="mxd-container grid-container">
            <div className="mxd-block loading-wrap">
              <div className="container-fluid px-0">
                <div className="row gx-0">
                  <div className="col-12 col-xl-2 mxd-grid-item no-margin">
                    <div className="mxd-block__name name-inner-headline loading__item">
                      <p className="mxd-point-subtitle">
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          x="0px"
                          y="0px"
                          width="20px"
                          height="20px"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fill="currentColor"
                            d="M19.6,9.6c0,0-3,0-4,0c-0.4,0-1.8-0.2-1.8-0.2c-0.6-0.1-1.1-0.2-1.6-0.6c-0.5-0.3-0.9-0.8-1.2-1.2 c-0.3-0.4-0.4-0.9-0.5-1.4c0,0-0.1-1.1-0.2-1.5c-0.1-1.1,0-4.4,0-4.4C10.4,0.2,10.2,0,10,0S9.6,0.2,9.6,0.4c0,0,0.1,3.3,0,4.4 c0,0.4-0.2,1.5-0.2,1.5C9.4,6.7,9.2,7.2,9,7.6C8.7,8.1,8.2,8.5,7.8,8.9c-0.5,0.3-1,0.5-1.6,0.6c0,0-1.2,0.1-1.7,0.2 c-1,0.1-4.2,0-4.2,0C0.2,9.6,0,9.8,0,10c0,0.2,0.2,0.4,0.4,0.4c0,0,3.1-0.1,4.2,0c0.4,0,1.7,0.2,1.7,0.2c0.6,0.1,1.1,0.2,1.6,0.6 c0.4,0.3,0.8,0.7,1.1,1.1c0.3,0.5,0.5,1,0.6,1.6c0,0,0.1,1.3,0.2,1.7c0,1,0,4.1,0,4.1c0,0.2,0.2,0.4,0.4,0.4s0.4-0.2,0.4-0.4 c0,0,0-3.1,0-4.1c0-0.4,0.2-1.7,0.2-1.7c0.1-0.6,0.2-1.1,0.6-1.6c0.3-0.4,0.7-0.8,1.1-1.1c0.5-0.3,1-0.5,1.6-0.6 c0,0,1.3-0.1,1.8-0.2c1,0,4,0,4,0c0.2,0,0.4-0.2,0.4-0.4C20,9.8,19.8,9.6,19.6,9.6L19.6,9.6z"
                          />
                        </svg>
                        <span>{project.category}</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-10 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__inner-headline">
                        <div style={{ marginBottom: "1.6rem" }}>
                          <Link
                            href="/works"
                            className="btn btn-line-xsmall btn-muted slide-left anim-no-delay"
                          >
                            <i className="ph ph-arrow-left" />
                            <span>Back to All Works</span>
                          </Link>
                        </div>
                        <h1 className="inner-headline__title loading__item">
                          {project.title}
                        </h1>
                        <p className="inner-headline__text t-large t-bright loading__item">
                          {project.summary}
                        </p>
                        <div
                          className="loading__item"
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "1rem",
                            marginTop: "2.4rem",
                          }}
                        >
                          {project.liveUrl ? (
                            <AnimatedButton
                              text="Live Deployment"
                              className="btn btn-anim btn-default btn-opposite slide-right-up"
                              href={project.liveUrl}
                              target="_blank"
                            >
                              <i className="ph-bold ph-arrow-up-right" />
                            </AnimatedButton>
                          ) : null}
                          {project.repoUrl ? (
                            <AnimatedButton
                              text="Source Code"
                              className="btn btn-anim btn-default btn-outline slide-right-up"
                              href={project.repoUrl}
                              target="_blank"
                            >
                              <i className="ph-bold ph-arrow-up-right" />
                            </AnimatedButton>
                          ) : null}
                          {project.secondaryUrl ? (
                            <AnimatedButton
                              text={project.secondaryUrl.label}
                              className="btn btn-anim btn-default btn-outline slide-right-up"
                              href={project.secondaryUrl.href}
                              target="_blank"
                            >
                              <i className="ph-bold ph-arrow-up-right" />
                            </AnimatedButton>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual + Metadata */}
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="kj-case-hero">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1280px"
                    className={isSvg ? "kj-case-hero__svg" : undefined}
                    style={{
                      objectFit: isSvg ? "contain" : "cover",
                      backgroundColor: isSvg ? "#111216" : undefined,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "1.2rem",
                      padding: "2.4rem",
                      background:
                        "radial-gradient(circle at 25% 25%, #232a27 0%, #101412 72%)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--_font-accent)",
                        fontSize: "clamp(2.8rem, 7vw, 7.2rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.04em",
                        color: "#fafbf8",
                        textAlign: "center",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {project.monogram || project.title}
                    </span>
                    <span
                      className="tag tag-default tag-permanent"
                      style={{ whiteSpace: "normal", textAlign: "center", height: "auto", padding: "0.5rem 1.4rem" }}
                    >
                      {project.role} | {project.year}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mxd-block" style={{ marginTop: "3.2rem" }}>
              <div className="kj-case-metrics">
                <div className="kj-case-metric">
                  <p
                    className="t-small t-muted"
                    style={{ marginBottom: "0.4rem" }}
                  >
                    Role
                  </p>
                  <p className="t-medium t-bright" style={{ fontWeight: 600 }}>
                    {project.role}
                  </p>
                </div>
                <div className="kj-case-metric">
                  <p
                    className="t-small t-muted"
                    style={{ marginBottom: "0.4rem" }}
                  >
                    Timeline
                  </p>
                  <p className="t-medium t-bright" style={{ fontWeight: 600 }}>
                    {project.year}
                  </p>
                </div>
                <div className="kj-case-metric">
                  <p
                    className="t-small t-muted"
                    style={{ marginBottom: "0.4rem" }}
                  >
                    Category
                  </p>
                  <p className="t-medium t-bright" style={{ fontWeight: 600 }}>
                    {project.category}
                  </p>
                </div>
                <div className="kj-case-metric">
                  <p
                    className="t-small t-muted"
                    style={{ marginBottom: "0.4rem" }}
                  >
                    Status
                  </p>
                  <p className="t-medium t-bright" style={{ fontWeight: 600 }}>
                    {project.status}
                  </p>
                </div>
              </div>

              {project.metrics && project.metrics.length > 0 ? (
                <div
                  className="kj-case-metrics"
                  style={{ marginTop: "1.6rem" }}
                >
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="kj-case-metric"
                      style={{ borderColor: "var(--accent)" }}
                    >
                      <p
                        className="t-small t-muted"
                        style={{ marginBottom: "0.4rem" }}
                      >
                        {metric.label}
                      </p>
                      <p
                        className="t-large t-bright"
                        style={{
                          fontFamily: "var(--_font-accent)",
                          fontWeight: 700,
                        }}
                      >
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-res-list">
                <div className="mxd-res-list__item">
                  <div className="mxd-res-list__divider" />
                  <div className="mxd-res-list__content">
                    <div className="mxd-res-list__data">
                      <div className="mxd-res-list__title">
                        <h4>Overview</h4>
                        <p className="mxd-res-list__source">Project Scope</p>
                      </div>
                      <div className="mxd-res-list__descr">
                        <p className="t-medium t-bright">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="mxd-res-list__year">
                      <p>01</p>
                    </div>
                  </div>
                  <div className="mxd-res-list__divider" />
                </div>

                <div className="mxd-res-list__item">
                  <div className="mxd-res-list__divider" />
                  <div className="mxd-res-list__content">
                    <div className="mxd-res-list__data">
                      <div className="mxd-res-list__title">
                        <h4>Problem &amp; Context</h4>
                        <p className="mxd-res-list__source">
                          Why It Was Needed
                        </p>
                      </div>
                      <div className="mxd-res-list__descr">
                        <p className="t-small">{project.problem}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__year">
                      <p>02</p>
                    </div>
                  </div>
                  <div className="mxd-res-list__divider" />
                </div>

                <div className="mxd-res-list__item">
                  <div className="mxd-res-list__divider" />
                  <div className="mxd-res-list__content">
                    <div className="mxd-res-list__data">
                      <div className="mxd-res-list__title">
                        <h4>Engineering Approach</h4>
                        <p className="mxd-res-list__source">Execution</p>
                      </div>
                      <div className="mxd-res-list__descr">
                        <p className="t-small">{project.solution}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__year">
                      <p>03</p>
                    </div>
                  </div>
                  <div className="mxd-res-list__divider" />
                </div>

                <div className="mxd-res-list__item">
                  <div className="mxd-res-list__divider" />
                  <div className="mxd-res-list__content">
                    <div className="mxd-res-list__data">
                      <div className="mxd-res-list__title">
                        <h4>Architecture &amp; Stack</h4>
                        <p className="mxd-res-list__source">System Breakdown</p>
                      </div>
                      <div className="mxd-res-list__descr">
                        <ul
                          className="kj-case-list"
                          style={{ marginBottom: "2rem" }}
                        >
                          {project.architecture.map((line) => (
                            <li key={line}>
                              <p className="t-small">{line}</p>
                            </li>
                          ))}
                        </ul>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.65rem",
                          }}
                        >
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="tag tag-default tag-outline"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="mxd-res-list__year">
                      <p>04</p>
                    </div>
                  </div>
                  <div className="mxd-res-list__divider" />
                </div>

                <div className="mxd-res-list__item">
                  <div className="mxd-res-list__divider" />
                  <div className="mxd-res-list__content">
                    <div className="mxd-res-list__data">
                      <div className="mxd-res-list__title">
                        <h4>Key Outcomes</h4>
                        <p className="mxd-res-list__source">Measured Results</p>
                      </div>
                      <div className="mxd-res-list__descr">
                        <ul className="kj-case-list">
                          {project.highlights.map((item) => (
                            <li key={item}>
                              <p className="t-small">{item}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mxd-res-list__year">
                      <p>05</p>
                    </div>
                  </div>
                  <div className="mxd-res-list__divider" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Project Links */}
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-links-lines">
                {project.liveUrl ? (
                  <div className="mxd-links-lines__item">
                    <div className="mxd-links-lines__divider" />
                    <a
                      className="mxd-links-lines__link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h6 className="mxd-links-lines__title">
                        Live Deployment{" "}
                        <span className="t-small t-muted">
                          · {project.liveUrl}
                        </span>
                      </h6>
                      <div className="mxd-links-lines__icon">
                        <i className="ph ph-arrow-up-right" />
                      </div>
                    </a>
                    <div className="mxd-links-lines__divider" />
                  </div>
                ) : null}
                {project.repoUrl ? (
                  <div className="mxd-links-lines__item">
                    <div className="mxd-links-lines__divider" />
                    <a
                      className="mxd-links-lines__link"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h6 className="mxd-links-lines__title">
                        GitHub Repository{" "}
                        <span className="t-small t-muted">
                          · {project.repoUrl}
                        </span>
                      </h6>
                      <div className="mxd-links-lines__icon">
                        <i className="ph ph-arrow-up-right" />
                      </div>
                    </a>
                    <div className="mxd-links-lines__divider" />
                  </div>
                ) : null}
                <div className="mxd-links-lines__item">
                  <div className="mxd-links-lines__divider" />
                  <a
                    className="mxd-links-lines__link"
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h6 className="mxd-links-lines__title">
                      Updated Resume (PDF){" "}
                      <span className="t-small t-muted">
                        · Full CV &amp; Roles
                      </span>
                    </h6>
                    <div className="mxd-links-lines__icon">
                      <i className="ph ph-arrow-up-right" />
                    </div>
                  </a>
                  <div className="mxd-links-lines__divider" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="kj-case-nav">
                <Link
                  href={`/works/${prev.slug}`}
                  className="kj-case-nav__card"
                >
                  <span className="t-small t-muted">Previous Project</span>
                  <span
                    className="t-large t-bright"
                    style={{
                      fontFamily: "var(--_font-accent)",
                      fontWeight: 600,
                    }}
                  >
                    {prev.title}
                  </span>
                  <span className="t-small t-muted">{prev.category}</span>
                </Link>
                <Link
                  href={`/works/${next.slug}`}
                  className="kj-case-nav__card kj-case-nav__card--next"
                >
                  <span className="t-small t-muted">Next Project</span>
                  <span
                    className="t-large t-bright"
                    style={{
                      fontFamily: "var(--_font-accent)",
                      fontWeight: 600,
                    }}
                  >
                    {next.title}
                  </span>
                  <span className="t-small t-muted">{next.category}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Promo CTA */}
        <div className="mxd-section overflow-hidden">
          <div className="mxd-container">
            <div className="mxd-block">
              <div className="mxd-promo">
                <div className="mxd-promo__inner mxd-promo__overlay-scrim anim-zoom-out-container">
                  <div className="mxd-promo__bg" />
                  <div className="mxd-promo__content">
                    <p className="mxd-promo__title anim-uni-in-up">
                      <RevealText
                        as="span"
                        className="mxd-promo__caption reveal-type"
                      >
                        {"Need an engineer for your team?"}
                      </RevealText>
                    </p>
                    <div className="mxd-promo__controls anim-uni-in-up">
                      <AnimatedButton
                        text="Contact Me"
                        className="btn btn-anim btn-default btn-large btn-additional slide-right-up"
                        href="/contact"
                      >
                        <i className="ph-bold ph-arrow-up-right" />
                      </AnimatedButton>
                    </div>
                  </div>
                  <div className="mxd-promo__images">
                    <Image
                      className="promo-image promo-image-1"
                      alt="Abstract 3D graphic"
                      src="/img/illustrations/cta-img-01.webp"
                      width={800}
                      height={912}
                    />
                    <Image
                      className="promo-image promo-image-2"
                      alt="Abstract 3D graphic"
                      src="/img/illustrations/cta-img-02.webp"
                      width={600}
                      height={601}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer2 />
    </>
  );
}
