"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import awardsData from "@/data/awards.json";
import RevealText from "@/components/animation/RevealText";
import AnimatedButton from "@/components/animation/AnimatedButton";

export default function Awards() {
  const [hoverState, setHoverState] = useState<{
    activeIndex: number | null;
    x: number;
  }>({
    activeIndex: null,
    x: 0,
  });

  const handlePointer = (
    index: number,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.min(
      Math.max(e.clientX - rect.left, 180),
      Math.max(220, rect.width - 40),
    );
    setHoverState({ activeIndex: index, x: relX });
  };

  const handleMouseLeave = () => {
    setHoverState((prev) => ({ activeIndex: null, x: prev.x }));
  };

  return (
    <div className="mxd-section overflow-hidden padding-default mobile-title">
      <div className="mxd-container grid-container">
        <div className="mxd-block">
          <div className="mxd-section-title">
            <div className="container-fluid p-0">
              <div className="row g-0">
                <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                  <div className="mxd-section-title__hrtitle anim-uni-in-up">
                    <RevealText as="h2" className="reveal-type">
                      Research, security &amp;
                      <br />
                      milestones
                    </RevealText>
                  </div>
                </div>
                <div className="col-12 col-xl-3 mxd-grid-item no-margin" />
                <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                  <div className="mxd-section-title__hrcontrols pre-title anim-uni-in-up">
                    <AnimatedButton
                      text="View All Works"
                      className="btn btn-anim btn-default btn-outline slide-right-up"
                      href="/works"
                    >
                      <i className="ph-bold ph-arrow-up-right" />
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-block">
          <div className="mxd-awards-list hover-reveal">
            {awardsData.map((award, index) => {
              const isExternal =
                award.url.startsWith("http") || award.url.endsWith(".pdf");
              const isActive = hoverState.activeIndex === index;
              const content = (
                <>
                  <div className="mxd-awards-list__border anim-uni-in-up" />
                  <div
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: "translate(-50%, -50%)",
                      top: "50%",
                      left: isActive && hoverState.x > 0 ? hoverState.x : "62%",
                      pointerEvents: "none",
                      borderRadius: "var(--_radius-m)",
                      overflow: "hidden",
                      zIndex: 25,
                      boxShadow: "0 24px 48px rgba(0, 0, 0, 0.28)",
                      transition: "opacity 0.2s ease",
                    }}
                    className="hover-reveal__content hover-reveal-260x260"
                  >
                    <Image
                      className="hover-reveal__image"
                      style={{
                        transform: isActive ? "scale(1,1)" : "scale(1,1.15)",
                        transition: "transform 0.25s ease",
                      }}
                      alt={award.title}
                      src={award.image}
                      width={award.imageWidth}
                      height={award.imageHeight}
                    />
                  </div>
                  <div className="mxd-awards-list__inner">
                    <div className="container-fluid px-0">
                      <div className="row gx-0">
                        <div className="col-12 col-xl-8 mxd-grid-item no-margin">
                          <div className="mxd-awards-list__title anim-uni-in-up">
                            <div className="mxd-awards-list__icon">
                              <i className="ph ph-arrow-right" />
                            </div>
                            <p>{award.title}</p>
                          </div>
                        </div>
                        <div className="col-6 col-md-6 col-xl-2 mxd-grid-item no-margin">
                          <div className="mxd-awards-list__tagslist">
                            <ul>
                              {award.tags.map((tag, tagIndex) => (
                                <li key={tagIndex} className="anim-uni-in-up">
                                  <p className="t-small">{tag}</p>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="col-6 col-md-6 col-xl-2 mxd-grid-item no-margin">
                          <div className="mxd-awards-list__date anim-uni-in-up">
                            <p className="t-small">{award.date}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mxd-awards-list__border anim-uni-in-up" />
                </>
              );

              if (isExternal) {
                return (
                  <a
                    key={index}
                    className="mxd-awards-list__item hover-reveal__item"
                    href={award.url}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={(e) => handlePointer(index, e)}
                    onMouseMove={(e) => handlePointer(index, e)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link
                  key={index}
                  className="mxd-awards-list__item hover-reveal__item"
                  href={award.url}
                  scroll={!award.url.includes("#")}
                  onMouseEnter={(e) => handlePointer(index, e)}
                  onMouseMove={(e) => handlePointer(index, e)}
                  onMouseLeave={handleMouseLeave}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
