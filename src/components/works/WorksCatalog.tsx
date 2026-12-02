"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimatedButton from "@/components/animation/AnimatedButton";
import {
  PROJECTS,
  MORE_DEPLOYMENTS,
  type ProjectCategory,
} from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Models",
  "Full-Stack Web",
  "Developer Tools",
  "Security & Testing",
  "Systems & Native",
];

export default function WorksCatalog() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All",
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <div className="mxd-section padding-default">
        <div className="mxd-container grid-container">
          <div className="mxd-block">
            <div
              className="mxd-services-cards__tags"
              style={{
                marginBottom: "4rem",
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`tag tag-default ${
                      isSelected ? "tag-opposite" : "tag-outline"
                    }`}
                    style={{
                      cursor: "pointer",
                      background: isSelected
                        ? "var(--base-opp)"
                        : "transparent",
                      color: isSelected
                        ? "var(--t-opp-bright)"
                        : "var(--t-bright)",
                      borderColor: "var(--st-bright)",
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="container-fluid p-0">
              <div className="row g-0">
                {filteredProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="col-12 col-xl-6 mxd-grid-item"
                    style={{ marginBottom: "5rem" }}
                  >
                    <div className="mxd-project-item">
                      {project.image ? (
                        <Link
                          href={`/works/${project.slug}`}
                          style={{
                            display: "block",
                            position: "relative",
                            width: "100%",
                            aspectRatio: "3 / 2",
                            overflow: "hidden",
                            borderRadius: "var(--_radius-m)",
                            backgroundColor: "var(--base-tint)",
                            marginBottom: "2rem",
                          }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            width={1200}
                            height={800}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: project.image.endsWith(".svg")
                                ? "contain"
                                : "cover",
                              padding: project.image.endsWith(".svg")
                                ? "clamp(2rem, 5vw, 4rem)"
                                : 0,
                              backgroundColor: project.image.endsWith(".svg")
                                ? "#111216"
                                : undefined,
                            }}
                          />
                          <div className="mxd-project-item__tags">
                            <span className="tag tag-default tag-permanent">
                              {project.category}
                            </span>
                            {project.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="tag tag-default tag-permanent"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </Link>
                      ) : (
                        <Link
                          href={`/works/${project.slug}`}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            position: "relative",
                            width: "100%",
                            aspectRatio: "3 / 2",
                            overflow: "hidden",
                            borderRadius: "var(--_radius-m)",
                            background:
                              "radial-gradient(circle at 25% 25%, #232a27 0%, #101412 72%)",
                            marginBottom: "2rem",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "var(--_font-accent)",
                              fontSize: "clamp(2.8rem, 7vw, 5.2rem)",
                              fontWeight: 700,
                              letterSpacing: "-0.04em",
                              color: "#ffffff",
                              textAlign: "center",
                              paddingInline: "1.6rem",
                              overflowWrap: "anywhere",
                            }}
                          >
                            {project.monogram || project.title}
                          </span>
                          <div className="mxd-project-item__tags">
                            <span className="tag tag-default tag-permanent">
                              {project.category}
                            </span>
                            {project.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="tag tag-default tag-permanent"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </Link>
                      )}

                      <div className="mxd-project-item__promo">
                        <div
                          className="mxd-project-item__name"
                          style={{ marginBottom: "0.6rem" }}
                        >
                          <Link href={`/works/${project.slug}`}>
                            <span>{project.title}</span>
                          </Link>
                        </div>
                        <p
                          className="t-small t-muted"
                          style={{ marginBottom: "0.8rem" }}
                        >
                          {project.role} | {project.year}
                        </p>
                        <p
                          className="t-small"
                          style={{ marginBottom: "1.6rem" }}
                        >
                          {project.description}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "1rem",
                          }}
                        >
                          <AnimatedButton
                            text="View Details"
                            className="btn btn-anim btn-default btn-small btn-opposite slide-right-up"
                            href={`/works/${project.slug}`}
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </AnimatedButton>
                          {project.liveUrl ? (
                            <AnimatedButton
                              text="Live Demo"
                              className="btn btn-anim btn-default btn-small btn-outline slide-right-up"
                              href={project.liveUrl}
                              target="_blank"
                            >
                              <i className="ph-bold ph-arrow-up-right" />
                            </AnimatedButton>
                          ) : null}
                          {project.repoUrl ? (
                            <AnimatedButton
                              text="Source Code"
                              className="btn btn-anim btn-default btn-small btn-outline slide-right-up"
                              href={project.repoUrl}
                              target="_blank"
                            >
                              <i className="ph-bold ph-arrow-up-right" />
                            </AnimatedButton>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mxd-section padding-pre-title">
        <div className="mxd-container grid-container">
          <div className="mxd-block">
            <h2 className="t-large t-bright" style={{ marginBottom: "2.4rem" }}>
              More live deployments
            </h2>
            <div className="mxd-links-lines">
              {MORE_DEPLOYMENTS.map((item) => (
                <div key={item.name} className="mxd-links-lines__item">
                  <div className="mxd-links-lines__divider" />
                  <a
                    className="mxd-links-lines__link"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h6 className="mxd-links-lines__title">
                      {item.name}{" "}
                      <span className="t-small t-muted">· {item.tag}</span>
                    </h6>
                    <div className="mxd-links-lines__icon">
                      <i className="ph ph-arrow-up-right" />
                    </div>
                  </a>
                  <div className="mxd-links-lines__divider" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
