import type { Metadata } from "next";
import React from "react";
import AnimateRotation from "@/components/animation/AnimateRotation";
import AnimatedButton from "@/components/animation/AnimatedButton";
import Awards from "@/components/common/Awards";
import BackgroundParallax from "@/components/animation/BackgroundParallax";
import Counter from "@/components/common/Counter";
import Footer2 from "@/components/footers/Footer2";
import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/animation/RevealText";
import StackCards from "@/components/animation/StackCards";
import TestimonialsSlider from "@/components/common/TestimonialsSlider";
import VelocityMarquee from "@/components/animation/VelocityMarquee";
import JsonLd from "@/components/seo/JsonLd";
import { TECH_STACK, TECH_STACK_GROUPS } from "@/data/portfolio";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Selected Systems",
  description:
    "Open-weight AI models, developer CLI tooling, security verification software, and bug bounty disclosures by Jethro Oluwaseun Jerry (King Jethro).",
  path: "/home-main",
});

const MARQUEE_SERVICES = [
  "AI Models",
  "Full-Stack",
  "Bug Bounty",
  "Developer Tools",
  "Systems Craft",
];

const APPROACH_ITEMS = [
  {
    icon: "/img/tech-icons/official/go.svg",
    title: "Systems Thinking",
    description:
      "Architecting modular TypeScript, Go, and Rust tools alongside reliable full-stack applications engineered from first principles.",
  },
  {
    icon: "/img/tech-icons/official/gemini.svg",
    title: "Open-Weight Models & AI Tooling",
    description:
      "Fine-tuning Moxie0.1 (50 downloads) and Moxie0.2-14B-T4-preview (260 monthly downloads) alongside local-first AI workspaces and MCP integrations.",
  },
  {
    icon: "/img/tech-icons/official/react.svg",
    title: "Fintech, Web & Mobile Systems",
    description:
      "Shipping WITTY Fintech and WIZZY AI web/mobile platforms, Go microservices, React Native with Ignite DSL, and OLED Kotlin utilities.",
  },
  {
    icon: "/img/tech-icons/official/react.svg",
    title: "Student Lecturer (2025-2026)",
    description:
      "Lectured React.js and React Native at Lincoln University College Abuja after our HOD departed: 70+ students across 3 intakes, achieving an 88% pass rate (grades C+ to A).",
  },
  {
    icon: "/img/tech-icons/security.svg",
    title: "HackerOne & Bugcrowd Security",
    description:
      "Verified disclosures across Mercado Libre (2 Critical), Arc.io (1 Critical, 1 Medium), PayPal (1 Medium), and Supabase (1 Medium, 2 Low).",
  },
];

export default function HomeMainPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Selected Systems", path: "/home-main" },
        ])}
      />
      <main id="mxd-page-content" className="mxd-page-content">
        <div className="mxd-section mxd-hero-section mxd-hero-fullheight">
          <div className="mxd-hero-01">
            <div className="mxd-hero-01__wrap loading-wrap">
              <div className="mxd-hero-01__top">
                <div className="mxd-hero-01__title-wrap">
                  <div className="mxd-hero-01__images mxd-floating-img">
                    <div className="hero-01-image image-01 mxd-floating-img__item loading__fade">
                      <Image
                        className="mxd-pulse"
                        alt="Hero accent"
                        src="/img/hero/01_hero-img.webp"
                        width={700}
                        height={687}
                      />
                    </div>
                    <div className="hero-01-image image-02 mxd-floating-img__item loading__fade">
                      <Image
                        className="mxd-move"
                        alt="Hero accent"
                        src="/img/hero/02_hero-img.webp"
                        width={700}
                        height={798}
                      />
                    </div>
                    <div className="hero-01-image image-03 mxd-floating-img__item loading__fade">
                      <Image
                        className="mxd-rotate"
                        alt="Hero accent"
                        src="/img/hero/03_hero-img.webp"
                        width={700}
                        height={704}
                      />
                    </div>
                  </div>
                  <div className="mxd-hero-01__marquee loading__item">
                    <VelocityMarquee className="marquee marquee-right--gsap">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <div
                          key={idx}
                          className="marquee__item item-regular text"
                        >
                          <p>systems</p>
                          <svg
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 80 80"
                            fill="currentColor"
                          >
                            <path
                              fill="currentColor"
                              d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                            />
                          </svg>
                        </div>
                      ))}
                    </VelocityMarquee>
                  </div>
                  <h1 className="hero-01-title">
                    <span className="hero-01-title__row loading__item">
                      <em className="hero-01-title__item">Code,</em>
                      <em className="hero-01-title__item title-item-transparent">
                        AI
                      </em>
                    </span>
                    <span className="hero-01-title__row loading__item">
                      <em className="hero-01-title__item title-item-image">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          version="1.1"
                          viewBox="0 0 20 20"
                        >
                          <path d="M19.6,9.6h-3.9c-.4,0-1.8-.2-1.8-.2-.6,0-1.1-.2-1.6-.6-.5-.3-.9-.8-1.2-1.2-.3-.4-.4-.9-.5-1.4,0,0,0-1.1-.2-1.5V.4c0-.2-.2-.4-.4-.4s-.4.2-.4.4v4.4c0,.4-.2,1.5-.2,1.5,0,.5-.2,1-.5,1.4-.3.5-.7.9-1.2,1.2s-1,.5-1.6.6c0,0-1.2,0-1.7.2H.4c-.2,0-.4.2-.4.4s.2.4.4.4h4.1c.4,0,1.7.2,1.7.2.6,0,1.1.2,1.6.6.4.3.8.7,1.1,1.1.3.5.5,1,.6,1.6,0,0,0,1.3.2,1.7v4.1c0,.2.2.4.4.4s.4-.2.4-.4v-4.1c0-.4.2-1.7.2-1.7,0-.6.2-1.1.6-1.6.3-.4.7-.8,1.1-1.1.5-.3,1-.5,1.6-.6,0,0,1.3,0,1.8-.2h3.9c.2,0,.4-.2.4-.4s-.2-.4-.4-.4h0Z" />
                        </svg>
                      </em>
                      <em className="hero-01-title__item">and systems craft</em>
                    </span>
                  </h1>
                </div>
              </div>
              <div className="mxd-hero-01__bottom">
                <div className="mxd-hero-01__data-wrap">
                  <div className="mxd-hero-01__dash-line dash-line loading__fade" />
                  <div className="mxd-hero-01__data-btn loading__fade">
                    <a
                      href="#projects"
                      className="btn-rotating btn-rotating-120-160"
                    >
                      <AnimateRotation
                        as="svg"
                        version="1.1"
                        id="scrollDown"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        x="0px"
                        y="0px"
                        viewBox="0 0 160 160"
                        xmlSpace="preserve"
                        className="btn-rotating__text animate-rotation"
                        value={360}
                      >
                        <defs>
                          <path
                            id="textPath"
                            d="M149.7,80c0,38.5-31.2,69.7-69.7,69.7S10.3,118.5,10.3,80S41.5,10.3,80,10.3S149.7,41.5,149.7,80z"
                          />
                        </defs>
                        <g>
                          <use xlinkHref="#textPath" fill="none" />
                          <text>
                            <textPath xlinkHref="#textPath">
                              Scroll for More * Scroll for More * Scroll for
                              More *
                            </textPath>
                          </text>
                        </g>
                      </AnimateRotation>
                      <Image
                        className="btn-rotating__image"
                        alt="Scroll cue"
                        src="/img/icons/300x300_obj-btn-01.webp"
                        width={300}
                        height={300}
                      />
                    </a>
                  </div>
                  <div className="mxd-hero-01__data-descr loading__fade">
                    <p className="t-bright">
                      Jethro Oluwaseun Jerry (King Jethro): open-weight AI
                      models, Go/Rust developer tools, full-stack systems, and
                      verified bug bounty research.
                    </p>
                  </div>
                  <div className="mxd-hero-01__data-socials loading__fade">
                    <ul>
                      <li>
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          fill="currentColor"
                        >
                          <path
                            fill="currentColor"
                            d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                          />
                        </svg>
                        <a
                          href="https://github.com/kingjethro999"
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub
                        </a>
                      </li>
                      <li>
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          fill="currentColor"
                        >
                          <path
                            fill="currentColor"
                            d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                          />
                        </svg>
                        <a
                          href="https://huggingface.co/KingJet999"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Hugging Face
                        </a>
                      </li>
                      <li>
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          fill="currentColor"
                        >
                          <path
                            fill="currentColor"
                            d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                          />
                        </svg>
                        <a
                          href="https://www.linkedin.com/in/king-jethro-jerry/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          LinkedIn
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mxd-hero-01__video-wrap loading__item">
                  <Image
                    className="mxd-hero-01__video"
                    src="/img/team/1600x1200_team-01.webp"
                    alt="Jethro Oluwaseun Jerry in Abuja studio"
                    width={1600}
                    height={1200}
                    style={{ objectFit: "cover" }}
                  />
                  <div className="mxd-hero-01__video-btn">
                    <Link
                      className="btn btn-round btn-round-medium btn-additional slide-right-up anim-no-delay"
                      href="/works"
                      aria-label="Explore all shipped works"
                    >
                      <i className="ph-fill ph-arrow-up-right" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-hero-01 padding-pre-manifest mobile-point-subtitle">
          <div className="mxd-container">
            <div className="mxd-divider">
              <BackgroundParallax
                scale={1.5}
                className="mxd-divider__image divider-image-1 parallax-img"
              />
            </div>
          </div>
        </div>
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="container-fluid px-0">
                <div className="row gx-0">
                  <div className="col-12 col-xl-5 mxd-grid-item no-margin">
                    <div className="mxd-block__name name-manifest">
                      <p className="mxd-point-subtitle anim-uni-in-up">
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
                        <span>Who I am</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-7 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__manifest">
                        <RevealText
                          as="p"
                          className="mxd-manifest reveal-type anim-uni-in-up"
                        >
                          I build developer tooling, autonomous AI agents,
                          native utilities, and resilient web &amp; mobile
                          systems that eliminate friction.
                        </RevealText>
                        <div className="mxd-manifest__controls anim-uni-in-up">
                          <AnimatedButton
                            text="Say Hello"
                            className="btn btn-anim btn-default btn-outline slide-right-up anim-uni-in-up"
                            href="/contact"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </AnimatedButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-grid-pre-mtext overflow-hidden">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-stats-cards">
                <div className="container-fluid px-0">
                  <div className="row gx-0">
                    <div className="col-12 col-xl-5 mxd-stats-cards__item mxd-grid-item anim-uni-scale-in-right">
                      <div className="mxd-stats-cards__inner align-end bg-accent radius-m padding-4">
                        <div className="mxd-counter">
                          <p
                            id="stats-counter-1"
                            className="mxd-counter__number mxd-stats-number opposite"
                          >
                            <Counter
                              max={310}
                              parentClass="mxd-counter__number mxd-stats-number opposite"
                            />
                            +
                          </p>
                          <p className="mxd-counter__descr t-140 t-bright opposite">
                            Hugging Face model
                            <br />
                            downloads (Dec 2026)
                          </p>
                        </div>
                        <div className="mxd-stats-cards__btngroup">
                          <AnimatedButton
                            text="AI Models & Bio"
                            className="btn btn-anim btn-default btn-outline opposite slide-right-up"
                            href="/about#security"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </AnimatedButton>
                        </div>
                        <div className="mxd-stats-cards__image mxd-stats-cards-image-1">
                          <Image
                            alt="Open-Weight AI Model Sculpture"
                            src="/img/illustrations/800x800_card-image-01.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-7 mxd-stats-cards__item mxd-grid-item anim-uni-scale-in-left">
                      <div className="mxd-stats-cards__inner align-end bg-base-tint radius-m padding-4">
                        <div className="mxd-stats-cards__btngroup">
                          <div className="mxd-avatars">
                            <div className="mxd-avatars__item">
                              <Image
                                alt="King Jethro"
                                src="/img/avatars/300x300_ava-02.webp"
                                width={300}
                                height={300}
                              />
                            </div>
                            <div className="mxd-avatars__item bg-base-opp">
                              <svg
                                className="mxd-avatars__icon"
                                version="1.1"
                                xmlns="http://www.w3.org/2000/svg"
                                x="0px"
                                y="0px"
                                width="60px"
                                height="60px"
                                viewBox="0 0 60 60"
                                xmlSpace="preserve"
                              >
                                <style
                                  type="text/css"
                                  dangerouslySetInnerHTML={{
                                    __html:
                                      "\n .icon-star {\n fill: var(--additional);\n }\n ",
                                  }}
                                />
                                <path
                                  className="icon-star"
                                  d="M58.9,28.9c0,0-9.1,0.1-12.1,0c-1.3,0-5.3-0.5-5.3-0.5c-1.7-0.2-3.4-0.7-4.8-1.7c-1.4-1-2.7-2.3-3.6-3.7 c-0.8-1.3-1.3-2.7-1.5-4.2c0,0-0.4-3.3-0.5-4.4c-0.2-3.3,0-13.1,0-13.1c0-0.6-0.5-1.1-1.1-1.1s-1.1,0.5-1.1,1.1 c0,0,0.2,9.8,0,13.1c0,1.1-0.5,4.4-0.5,4.4c-0.2,1.5-0.6,3-1.5,4.2c-0.9,1.5-2.2,2.7-3.6,3.7s-3,1.5-4.7,1.7c0,0-3.7,0.4-5,0.5 c-3.1,0.2-12.5,0-12.5,0C0.5,28.9,0,29.4,0,30s0.5,1.1,1.1,1.1c0,0,9.4-0.2,12.5,0c1.2,0,5,0.5,5,0.5c1.7,0.2,3.3,0.7,4.7,1.7 c1.3,0.9,2.4,2,3.3,3.3c1,1.4,1.5,3.1,1.7,4.8c0,0,0.4,3.9,0.5,5.2c0.1,3,0,12.2,0,12.2c0,0.6,0.5,1.1,1.1,1.1s1.1-0.5,1.1-1.1 c0,0-0.1-9.2,0-12.2c0-1.3,0.5-5.2,0.5-5.2c0.2-1.7,0.7-3.4,1.7-4.8c0.9-1.3,2-2.4,3.3-3.3c1.4-1,3.1-1.5,4.8-1.7 c0,0,3.9-0.4,5.3-0.5c3-0.1,12.1,0,12.1,0c0.6,0,1.1-0.5,1.1-1.1s-0.5-1.1-1.1-1.1l0,0L58.9,28.9z"
                                />
                              </svg>
                            </div>
                            <div className="mxd-avatars__item">
                              <Image
                                alt="Jethro Oluwaseun Jerry"
                                src="/img/avatars/300x300_ava-01.webp"
                                width={300}
                                height={300}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mxd-counter align-end">
                          <p
                            id="stats-counter-2"
                            className="mxd-counter__number mxd-stats-number"
                          >
                            <Counter
                              max={7}
                              parentClass="mxd-counter__number mxd-stats-number"
                            />
                          </p>
                          <p className="mxd-counter__descr t-140 t-bright">
                            Verified HackerOne &amp; Bugcrowd
                            <br />
                            security reports (3 Critical)
                          </p>
                        </div>
                        <div className="mxd-stats-cards__image mxd-stats-cards-image-2">
                          <Image
                            alt="Cryptographic Security Sculpture"
                            src="/img/illustrations/800x800_card-image-02.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-7 mxd-stats-cards__item mxd-grid-item anim-uni-scale-in-right">
                      <div className="mxd-stats-cards__inner bg-base-tint radius-m padding-4">
                        <div className="mxd-counter">
                          <p
                            id="stats-counter-3"
                            className="mxd-counter__number mxd-stats-number"
                          >
                            <Counter
                              max={70}
                              parentClass="mxd-counter__number mxd-stats-number"
                            />
                            +
                          </p>
                          <p className="mxd-counter__descr t-140 t-bright">
                            Students taught in React &amp; RN (2025-2026, 88%
                            pass rate)
                          </p>
                        </div>
                        <div className="mxd-stats-cards__btngroup">
                          <AnimatedButton
                            text="Teaching & Athletics"
                            className="btn btn-anim btn-default btn-outline slide-right-down"
                            href="/about#teaching"
                          >
                            <i className="ph-bold ph-arrow-down-right" />
                          </AnimatedButton>
                        </div>
                        <div className="mxd-stats-cards__image mxd-stats-cards-image-3">
                          <Image
                            alt="Machined Octagon Hardware"
                            src="/img/illustrations/800x800_card-image-03.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-5 mxd-stats-cards__item mxd-grid-item anim-uni-scale-in-left">
                      <div className="mxd-stats-cards__inner bg-base-tint radius-m padding-4">
                        <div className="mxd-counter">
                          <p
                            id="stats-counter-4"
                            className="mxd-counter__number mxd-stats-number"
                          >
                            <Counter
                              max={216}
                              parentClass="mxd-counter__number mxd-stats-number"
                            />
                            +
                          </p>
                          <p className="mxd-counter__descr t-140 t-bright">
                            Agent skills in Dev Marketplace
                            <br />
                            &amp; open-source tooling
                          </p>
                        </div>
                        <div className="mxd-stats-cards__btngroup">
                          <AnimatedButton
                            text="All Works"
                            className="btn btn-anim btn-default btn-outline slide-right-up"
                            href="/works"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </AnimatedButton>
                        </div>
                        <div className="mxd-stats-cards__image mxd-stats-cards-image-4">
                          <Image
                            alt="Systems CLI Patch Manifold"
                            src="/img/illustrations/800x800_card-image-04.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-mtext-pre-pinned">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee className="marquee marquee-right--gsap muted-extra">
                {MARQUEE_SERVICES.map((label) => (
                  <div
                    key={label}
                    className="marquee__item one-line item-regular text"
                  >
                    <p className="marquee__text">{label}</p>
                    <div className="marquee__image">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 80 80"
                        fill="currentColor"
                      >
                        <path
                          fill="currentColor"
                          d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                        />
                      </svg>
                    </div>
                  </div>
                ))}
              </VelocityMarquee>
            </div>
          </div>
        </div>
        <div id="projects" className="mxd-section padding-pre-stack">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-pinned-projects">
                <div className="container-fluid px-0">
                  <div className="row gx-0">
                    <div className="col-12 col-xl-5 mxd-pinned-projects__static">
                      <div className="mxd-pinned-projects__static-inner no-margin">
                        <div className="mxd-section-title no-margin-desktop">
                          <div className="container-fluid p-0">
                            <div className="row g-0">
                              <div className="col-12 mxd-grid-item no-margin">
                                <div className="mxd-section-title__title anim-uni-in-up">
                                  <RevealText as="h2" className="reveal-type">
                                    Featured
                                    <br />
                                    projects
                                  </RevealText>
                                </div>
                              </div>
                              <div className="col-12 mxd-grid-item no-margin">
                                <div className="mxd-section-title__descr anim-uni-in-up">
                                  <p>
                                    Production web platforms, AI tools,
                                    <br />
                                    and developer frameworks shipped live
                                  </p>
                                </div>
                              </div>
                              <div className="col-12 mxd-grid-item no-margin">
                                <div className="mxd-section-title__controls anim-uni-in-up">
                                  <AnimatedButton
                                    text="All Works"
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
                    </div>
                    <div className="col-12 col-xl-7 mxd-pinned-projects__scroll">
                      <div className="mxd-pinned-projects__scroll-inner mxd-grid-item no-margin">
                        <div className="mxd-project-item">
                          <Link
                            className="mxd-project-item__media anim-uni-in-up"
                            href="/works/moxie-learn"
                          >
                            <BackgroundParallax className="mxd-project-item__preview preview-image-1 parallax-img-small" />
                            <div className="mxd-project-item__tags">
                              <span className="tag tag-default tag-permanent">
                                Qwen3-14B
                              </span>
                              <span className="tag tag-default tag-permanent">
                                260 Downloads
                              </span>
                              <span className="tag tag-default tag-permanent">
                                Next.js
                              </span>
                            </div>
                          </Link>
                          <div className="mxd-project-item__promo">
                            <div className="mxd-project-item__name">
                              <Link
                                className="anim-uni-in-up"
                                href="/works/moxie-learn"
                              >
                                <span>Moxie Learn &amp; Models</span>{" "}
                                open-weight educational AI suite
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="mxd-project-item">
                          <Link
                            className="mxd-project-item__media anim-uni-in-up"
                            href="/works/prompt-dock"
                          >
                            <BackgroundParallax className="mxd-project-item__preview preview-image-2 parallax-img-small" />
                            <div className="mxd-project-item__tags">
                              <span className="tag tag-default tag-permanent">
                                Local-First
                              </span>
                              <span className="tag tag-default tag-permanent">
                                NVIDIA &amp; Groq
                              </span>
                              <span className="tag tag-default tag-permanent">
                                PostgreSQL
                              </span>
                            </div>
                          </Link>
                          <div className="mxd-project-item__promo">
                            <div className="mxd-project-item__name">
                              <Link
                                className="anim-uni-in-up"
                                href="/works/prompt-dock"
                              >
                                <span>Prompt Dock</span> local-first
                                multi-provider AI prompt workspace
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="mxd-project-item">
                          <Link
                            className="mxd-project-item__media"
                            href="/works/hauntview"
                          >
                            <BackgroundParallax className="mxd-project-item__preview preview-image-3 parallax-img-small" />
                            <div className="mxd-project-item__tags">
                              <span className="tag tag-default tag-permanent">
                                Playwright
                              </span>
                              <span className="tag tag-default tag-permanent">
                                25 Fault Rites
                              </span>
                              <span className="tag tag-default tag-permanent">
                                WCAG + MCP
                              </span>
                            </div>
                          </Link>
                          <div className="mxd-project-item__promo">
                            <div className="mxd-project-item__name">
                              <Link href="/works/hauntview">
                                <span>HauntView</span> deterministic web testing
                                &amp; accessibility engine
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="mxd-project-item">
                          <Link
                            className="mxd-project-item__media anim-uni-in-up"
                            href="/works/zelthia"
                          >
                            <BackgroundParallax className="mxd-project-item__preview preview-image-4 parallax-img-small" />
                            <div className="mxd-project-item__tags">
                              <span className="tag tag-default tag-permanent">
                                Next.js
                              </span>
                              <span className="tag tag-default tag-permanent">
                                FDA Data
                              </span>
                              <span className="tag tag-default tag-permanent">
                                AI Triage
                              </span>
                            </div>
                          </Link>
                          <div className="mxd-project-item__promo">
                            <div className="mxd-project-item__name">
                              <Link
                                className="anim-uni-in-up"
                                href="/works/zelthia"
                              >
                                <span>Zelthia Care</span> AI health companion
                                &amp; triage navigator
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="mxd-project-item">
                          <Link
                            className="mxd-project-item__media anim-uni-in-up"
                            href="/works/dev-space"
                          >
                            <BackgroundParallax className="mxd-project-item__preview preview-image-5 parallax-img-small" />
                            <div className="mxd-project-item__tags">
                              <span className="tag tag-default tag-permanent">
                                Next.js
                              </span>
                              <span className="tag tag-default tag-permanent">
                                TypeScript
                              </span>
                              <span className="tag tag-default tag-permanent">
                                Firebase
                              </span>
                            </div>
                          </Link>
                          <div className="mxd-project-item__promo">
                            <div className="mxd-project-item__name">
                              <Link
                                className="anim-uni-in-up"
                                href="/works/dev-space"
                              >
                                <span>Dev Space</span> real-time developer
                                collaboration platform
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-stacked-section">
          <div className="mxd-container grid-container">
            <div className="mxd-block mxd-grid-item no-margin">
              <div className="content__block">
                <StackCards className="stack-wrapper in-content-stack">
                  <div className="mxd-services-stack__inner justify-between bg-base-opp">
                    <div className="mxd-services-stack__controls">
                      <Link
                        className="btn btn-round btn-round-large btn-additional slide-right-up anim-no-delay"
                        href="/works/moxie-learn"
                        aria-label="View AI models and Hugging Face research"
                      >
                        <i className="ph ph-arrow-up-right" />
                      </Link>
                    </div>
                    <div className="mxd-services-stack__title width-60">
                      <h3 className="opposite">Open-Weight AI &amp; Fintech</h3>
                    </div>
                    <div className="mxd-services-stack__info width-60">
                      <div className="mxd-services-cards__tags">
                        <span className="tag tag-default tag-outline-opposite">
                          Moxie0.2-14B (260/mo)
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          Moxie0.1 (50)
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          WIZZY AI
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          Prompt Dock
                        </span>
                      </div>
                      <p className="t-small-mobile t-opposite">
                        Fine-tuned open-weight language models published on
                        Hugging Face alongside fintech AI workflows and
                        local-first multi-provider workspaces.
                      </p>
                    </div>
                    <div className="services-stack__image">
                      <Image
                        className="service-img service-img-s"
                        alt="Open-Weight AI Models"
                        src="/img/services/800x800_ser-01.webp"
                        width={800}
                        height={800}
                      />
                      <Image
                        className="service-img service-img-m"
                        alt="Open-Weight AI Models"
                        src="/img/services/1000x1000_ser-01.webp"
                        width={1000}
                        height={1000}
                      />
                    </div>
                  </div>
                  <div className="mxd-services-stack__inner justify-between bg-accent">
                    <div className="mxd-services-stack__controls">
                      <Link
                        className="btn btn-round btn-round-large btn-base slide-right-up anim-no-delay"
                        href="/about#security"
                        aria-label="View HackerOne and Bugcrowd disclosures"
                      >
                        <i className="ph ph-arrow-up-right" />
                      </Link>
                    </div>
                    <div className="mxd-services-stack__title width-60">
                      <h3 className="opposite">
                        Security &amp;
                        <br />
                        Bug Bounty Research
                      </h3>
                    </div>
                    <div className="mxd-services-stack__info width-60">
                      <div className="mxd-services-cards__tags">
                        <span className="tag tag-default tag-outline-opposite">
                          Mercado Libre (2 Crit)
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          Arc.io (1 Crit, 1 Med)
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          PayPal
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          Supabase
                        </span>
                      </div>
                      <p className="t-small-mobile t-opposite">
                        Verified disclosures across HackerOne and Bugcrowd
                        paired with deterministic browser verification via
                        HauntView.
                      </p>
                    </div>
                    <div className="services-stack__image">
                      <Image
                        className="service-img service-img-s"
                        alt="Security Research"
                        src="/img/services/800x800_ser-02.webp"
                        width={800}
                        height={800}
                      />
                      <Image
                        className="service-img service-img-m"
                        alt="Security Research"
                        src="/img/services/1000x1000_ser-02.webp"
                        width={1000}
                        height={1000}
                      />
                    </div>
                  </div>
                  <div className="mxd-services-stack__inner radius-dark justify-between bg-base-tint">
                    <div className="mxd-services-stack__controls">
                      <Link
                        className="btn btn-round btn-round-large btn-opposite slide-right-up anim-no-delay"
                        href="/works"
                        aria-label="View systems and CLI projects"
                      >
                        <i className="ph ph-arrow-up-right" />
                      </Link>
                    </div>
                    <div className="mxd-services-stack__title width-60">
                      <h3>
                        Systems, Go CLIs
                        <br />
                        &amp; Dev Tooling
                      </h3>
                    </div>
                    <div className="mxd-services-stack__info width-60">
                      <div className="mxd-services-cards__tags">
                        <span className="tag tag-default tag-outline">
                          Dev Marketplace (216+)
                        </span>
                        <span className="tag tag-default tag-outline">
                          Sayn (Rust)
                        </span>
                        <span className="tag tag-default tag-outline">
                          GOO (Go)
                        </span>
                        <span className="tag tag-default tag-outline">
                          Zyrk &amp; unixsr
                        </span>
                      </div>
                      <p className="t-small-mobile">
                        Built from scratch across Rust, Go, TypeScript, and
                        Python: compiler experiments, CLI agents, package
                        managers, and dual-runtime libraries.
                      </p>
                    </div>
                    <div className="services-stack__image">
                      <Image
                        className="service-img service-img-s"
                        alt="Systems and CLI Tooling"
                        src="/img/services/800x800_ser-03.webp"
                        width={800}
                        height={800}
                      />
                      <Image
                        className="service-img service-img-m"
                        alt="Systems and CLI Tooling"
                        src="/img/services/1000x1000_ser-03.webp"
                        width={1000}
                        height={1000}
                      />
                    </div>
                  </div>
                  <div className="mxd-services-stack__inner justify-between bg-base-opp">
                    <div className="mxd-services-stack__controls">
                      <Link
                        className="btn btn-round btn-round-large btn-additional slide-right-up anim-no-delay"
                        href="/about#teaching"
                        aria-label="Read teaching and athletics record"
                      >
                        <i className="ph ph-arrow-up-right" />
                      </Link>
                    </div>
                    <div className="mxd-services-stack__title width-60">
                      <h3 className="opposite">
                        Student Lecturer (2025-2026)
                        <br />
                        &amp; Team Leadership
                      </h3>
                    </div>
                    <div className="mxd-services-stack__info width-60">
                      <div className="mxd-services-cards__tags">
                        <span className="tag tag-default tag-outline-opposite">
                          70+ Students
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          88% Pass Rate
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          U-15 Captain
                        </span>
                        <span className="tag tag-default tag-outline-opposite">
                          2x Sports Week
                        </span>
                      </div>
                      <p className="t-small-mobile t-opposite">
                        Lectured React.js and React Native at Lincoln University
                        College Abuja (2025-2026) alongside championship
                        football and volleyball captaincy.
                      </p>
                    </div>
                    <div className="services-stack__image">
                      <Image
                        className="service-img service-img-s"
                        alt="Full-Stack Architecture"
                        src="/img/services/800x800_ser-04.webp"
                        width={800}
                        height={800}
                      />
                      <Image
                        className="service-img service-img-m"
                        alt="Full-Stack Architecture"
                        src="/img/services/1000x1000_ser-04.webp"
                        width={1000}
                        height={1000}
                      />
                    </div>
                  </div>
                </StackCards>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-pre-grid mobile-grid-s">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          Approach and philosophy
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p className="anim-uni-in-up">Systems</p>
                        <p className="anim-uni-in-up">Craft</p>
                        <p className="anim-uni-in-up">Security</p>
                      </div>
                    </div>
                    <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrcontrols anim-uni-in-up">
                        <AnimatedButton
                          text="Let's Chat"
                          className="btn btn-anim btn-default btn-outline slide-right-up"
                          href="/contact"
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
              <div className="mxd-approach-list">
                {APPROACH_ITEMS.map((item) => (
                  <div key={item.title} className="mxd-approach-list__item">
                    <div className="mxd-approach-list__border anim-uni-in-up" />
                    <div className="mxd-approach-list__inner">
                      <div className="container-fluid px-0">
                        <div className="row gx-0">
                          <div className="col-12 col-xl-2 mxd-grid-item no-margin">
                            <div className="mxd-approach-list__image anim-uni-in-up">
                              <Image
                                alt={item.title}
                                src={item.icon}
                                width={70}
                                height={70}
                              />
                            </div>
                          </div>
                          <div className="col-12 col-xl-4 mxd-grid-item no-margin">
                            <div className="mxd-approach-list__title anim-uni-in-up">
                              <h6>{item.title}</h6>
                            </div>
                          </div>
                          <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                            <div className="mxd-approach-list__descr anim-uni-in-up">
                              <p>{item.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mxd-approach-list__border anim-uni-in-up" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee
                direction="left"
                className="marquee marquee--gsap"
              >
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Moxie Learn preview"
                      src="/img/marquee/1200x1000_marquee-01.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Turning ideas
                    <br />
                    into products
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Prompt Dock preview"
                      src="/img/marquee/1200x1000_marquee-02.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="HauntView preview"
                      src="/img/marquee/1200x1000_marquee-03.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Built for
                    <br />
                    real scale
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Zelthia preview"
                      src="/img/marquee/1200x1000_marquee-04.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
              </VelocityMarquee>
              <VelocityMarquee
                direction="right"
                className="marquee marquee--gsap"
              >
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Sayn & GOO Systems"
                      src="/img/marquee/1200x1000_marquee-05.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Open-weight AI
                    <br />
                    &amp; tooling
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Dev Marketplace & CLI"
                      src="/img/marquee/1200x1000_marquee-06.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Full-Stack 3D Architecture"
                      src="/img/marquee/1200x1000_marquee-07.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Verified
                    <br />
                    security
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works">
                    <Image
                      alt="Zyrk & unixsr"
                      src="/img/marquee/1200x1000_marquee-08.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
              </VelocityMarquee>
            </div>
          </div>
        </div>
        <Awards />
        <TestimonialsSlider />
        <div className="mxd-section padding-mtext-pre-grid">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee className="marquee marquee-right--gsap muted-extra">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="marquee__item one-line item-regular text"
                  >
                    <p className="marquee__text">Tech Stack</p>
                    <div className="marquee__image">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 80 80"
                        fill="currentColor"
                      >
                        <path
                          fill="currentColor"
                          d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4C78.4,38.4,78.4,38.4,78.4,38.4z "
                        />
                      </svg>
                    </div>
                  </div>
                ))}
              </VelocityMarquee>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-tech-stack-cards grid-cards">
                {TECH_STACK.map((tech) => (
                  <div key={tech.name} className="mxd-tech-stack-cards__item">
                    <div className="mxd-tech-stack-cards__inner">
                      <Image
                        alt={tech.name}
                        src={tech.icon}
                        width={38}
                        height={38}
                        className={
                          tech.invertOnDark
                            ? "kj-tech-icon kj-tech-icon--invert-dark"
                            : "kj-tech-icon"
                        }
                      />
                      <div>
                        <p className="t-large t-bright t-caption">
                          {tech.name}
                        </p>
                        <p className="t-small t-muted">{tech.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="kj-stack-groups">
                {TECH_STACK_GROUPS.map((group) => (
                  <div key={group.category} className="kj-stack-group">
                    <div>
                      <h4 className="kj-stack-group__title">
                        {group.category}
                      </h4>
                      <p
                        className="t-small t-muted"
                        style={{ marginTop: "0.4rem" }}
                      >
                        {group.summary}
                      </p>
                    </div>
                    <div className="kj-stack-pills">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="tag tag-default tag-outline"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-blog">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title pre-grid">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-5 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle">
                        <RevealText
                          as="h2"
                          className="reveal-type anim-uni-in-up"
                        >
                          Featured systems
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-4 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p className="anim-uni-in-up">
                          Open-weight language models, CLI developer tools, and
                          security testing engines shipped from first
                          principles.
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrcontrols anim-uni-in-up">
                        <AnimatedButton
                          text="All Projects"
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
              <div className="mxd-blog-preview">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-4 mxd-blog-preview__item mxd-grid-item animate-card-3">
                      <Link
                        className="mxd-blog-preview__media"
                        href="/works/moxie-learn"
                      >
                        <BackgroundParallax className="mxd-blog-preview__image blog-preview-image-1 parallax-img-small" />
                        <div className="mxd-preview-hover">
                          <i className="mxd-preview-hover__icon">
                            <Image
                              alt="Open Moxie 0.2"
                              src="/img/icons/icon-eye.svg"
                              width={38}
                              height={21}
                            />
                          </i>
                        </div>
                        <div className="mxd-blog-preview__tags">
                          <span className="tag tag-default tag-permanent">
                            Qwen3-14B
                          </span>
                          <span className="tag tag-default tag-permanent">
                            260 Downloads
                          </span>
                        </div>
                      </Link>
                      <div className="mxd-blog-preview__data">
                        <Link
                          className="anim-uni-in-up"
                          href="/works/moxie-learn"
                        >
                          Moxie 0.2 14B open-weight <span>research model</span>
                        </Link>
                      </div>
                    </div>
                    <div className="col-12 col-xl-4 mxd-blog-preview__item mxd-grid-item animate-card-3">
                      <Link
                        className="mxd-blog-preview__media"
                        href="/works/prompt-dock"
                      >
                        <BackgroundParallax className="mxd-blog-preview__image blog-preview-image-2 parallax-img-small" />
                        <div className="mxd-preview-hover">
                          <i className="mxd-preview-hover__icon">
                            <Image
                              alt="Open Prompt Dock"
                              src="/img/icons/icon-eye.svg"
                              width={38}
                              height={21}
                            />
                          </i>
                        </div>
                        <div className="mxd-blog-preview__tags">
                          <span className="tag tag-default tag-permanent">
                            AI
                          </span>
                          <span className="tag tag-default tag-permanent">
                            Local-First
                          </span>
                        </div>
                      </Link>
                      <div className="mxd-blog-preview__data">
                        <Link
                          className="anim-uni-in-up"
                          href="/works/prompt-dock"
                        >
                          Prompt Dock: <span>multi-provider AI prompt</span>{" "}
                          workspace
                        </Link>
                      </div>
                    </div>
                    <div className="col-12 col-xl-4 mxd-blog-preview__item mxd-grid-item animate-card-3">
                      <Link
                        className="mxd-blog-preview__media"
                        href="/works/sayn-lang"
                      >
                        <BackgroundParallax className="mxd-blog-preview__image blog-preview-image-3 parallax-img-small" />
                        <div className="mxd-preview-hover">
                          <i className="mxd-preview-hover__icon">
                            <Image
                              alt="Open Sayn Language"
                              src="/img/icons/icon-eye.svg"
                              width={38}
                              height={21}
                            />
                          </i>
                        </div>
                        <div className="mxd-blog-preview__tags">
                          <span className="tag tag-default tag-permanent">
                            Rust
                          </span>
                          <span className="tag tag-default tag-permanent">
                            Language
                          </span>
                        </div>
                      </Link>
                      <div className="mxd-blog-preview__data">
                        <Link
                          className="anim-uni-in-up"
                          href="/works/sayn-lang"
                        >
                          Sayn: instruction-first{" "}
                          <span>AI programming language</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                        {"Let's build something meaningful!"}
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
