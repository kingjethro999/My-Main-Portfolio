import React from "react";
import AnimatedButton from "@/components/animation/AnimatedButton";
import Awards from "@/components/common/Awards";
import BackgroundParallax from "@/components/animation/BackgroundParallax";
import Counter from "@/components/common/Counter";
import Footer2 from "@/components/footers/Footer2";
import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/animation/RevealText";
import TechStackGrid from "@/components/common/TechStackGrid";
import VelocityMarquee from "@/components/animation/VelocityMarquee";
import FaqSection from "@/components/seo/FaqSection";
import {
  ATHLETICS_AND_LEADERSHIP,
  BUG_BOUNTY_FINDINGS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HF_MODELS,
  PROFILE,
  TEACHING_STORY,
  TECH_STACK_GROUPS,
} from "@/data/portfolio";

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
      "Architecting modular codebases, custom compilers, and developer tools from first principles for long-term speed and clarity.",
  },
  {
    icon: "/img/tech-icons/official/gemini.svg",
    title: "Open-Weight AI & Tooling",
    description:
      "Fine-tuning open-weight models on Hugging Face (Moxie0.1 and Moxie0.2-14B-T4-preview) alongside local-first AI workspaces and MCP integrations.",
  },
  {
    icon: "/img/tech-icons/official/react.svg",
    title: "Fintech, Web & Native Mobile",
    description:
      "Shipping WITTY Fintech and WIZZY AI platforms, Next.js apps, React Native apps, Go microservices, Rust compilers, and Kotlin Android tools.",
  },
  {
    icon: "/img/tech-icons/official/react.svg",
    title: "Teaching & Technical Leadership",
    description:
      "Lectured React.js and React Native at Lincoln University College Abuja (2025-2026), guiding 70+ students with an 88% pass rate (grades C+ to A) alongside CTO roles.",
  },
  {
    icon: "/img/tech-icons/security.svg",
    title: "Offensive Security",
    description:
      "Applying bug bounty methodology across HackerOne and Bugcrowd to uncover Critical and Medium vulnerabilities in production infrastructure.",
  },
];

export default function AboutPageContent() {
  return (
    <>
      <main
        id="mxd-page-content"
        className="mxd-page-content inner-page-content"
      >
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
                        <span>About Me</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-10 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__inner-headline">
                        <h1 className="inner-headline__title headline-img-before headline-img-06 loading__item">
                          Turning ideas into meaningful products
                        </h1>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-grid-pre-mtext">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-values loading__fade">
                <div className="container-fluid p-0">
                  <div className="row g-0 d-flex">
                    <div className="col-12 col-xl-2 mxd-values__item order-2 order-xl-1 mxd-grid-item no-margin animate-card-2">
                      <div className="mxd-values__lists fullheight-xl">
                        <div className="container-fluid p-0 fullheight-xl">
                          <div className="row g-0 fullheight-xl d-xl-flex flex-xl-column justify-content-xl-between">
                            <div className="col-12 col-sm-6 col-xl-12 mxd-values__lists-item">
                              <ul>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Fintech &amp; CTO Lead
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Full-Stack Web
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    AI &amp; Agents (MCP)
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Mobile (RN &amp; Expo)
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Dev Tooling &amp; CLIs
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Bug Bounty AppSec
                                  </p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-12 col-sm-6 col-xl-12 mxd-values__lists-item">
                              <ul>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    TypeScript &amp; React
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Go, Rust &amp; Python
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    PostgreSQL &amp; Mongo
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    FastAPI &amp; Django
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Docker &amp; K8s
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small anim-uni-in-up">
                                    Kotlin &amp; Three.js
                                  </p>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-4 mxd-values__item order-1 order-xl-2 mxd-grid-item no-margin animate-card-2">
                      <BackgroundParallax className="mxd-values__image image-large-desktop image-values-1 parallax-img-small" />
                    </div>
                    <div className="col-12 col-xl-6 mxd-values__item order-3 order-xl-3 mobile-reverse mxd-grid-item no-margin animate-card-2">
                      <BackgroundParallax className="mxd-values__image image-small-desktop image-values-2 parallax-img-small" />
                      <div className="mxd-values__descr has-top-list anim-uni-in-up">
                        <RevealText
                          as="p"
                          className="t-bright t-large reveal-type"
                        >
                          {PROFILE.fullBio}
                        </RevealText>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-mtext">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee className="marquee marquee-right--gsap muted-extra">
                <div className="marquee__toright">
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
                </div>
              </VelocityMarquee>
            </div>
          </div>
        </div>
        <Awards />
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee
                direction="left"
                className="marquee marquee--gsap"
              >
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/moxie-learn">
                    <Image
                      alt="Moxie Learn"
                      src="/img/marquee/1200x1000_marquee-01.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Open models
                    <br />
                    &amp; tooling
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/prompt-dock">
                    <Image
                      alt="Prompt Dock"
                      src="/img/marquee/1200x1000_marquee-02.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/hauntview">
                    <Image
                      alt="HauntView Testing"
                      src="/img/marquee/1200x1000_marquee-03.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Systems
                    <br />
                    &amp; craft
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/zelthia">
                    <Image
                      alt="Zelthia Care"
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
                  <Link className="marquee__link" href="/works/sayn-lang">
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
                    Verified
                    <br />
                    security
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/dev-marketplace">
                    <Image
                      alt="Dev Marketplace & CLI"
                      src="/img/marquee/1200x1000_marquee-06.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/3d-viewre">
                    <Image
                      alt="3D WebGL & Systems"
                      src="/img/marquee/1200x1000_marquee-07.webp"
                      width={1200}
                      height={1000}
                    />
                  </Link>
                </div>
                <div className="marquee__item has-caption padding-4">
                  <p>
                    Shipped
                    <br />
                    software
                  </p>
                </div>
                <div className="marquee__item image">
                  <Link className="marquee__link" href="/works/ignite-dsl">
                    <Image
                      alt="Ignite DSL & Unixsr"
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
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-team-cards">
                <div className="container-fluid p-0">
                  <div className="row g-0 flex-column-reverse flex-xl-row">
                    <div className="col-12 col-xl-8">
                      <div className="container-fluid p-0">
                        <div className="row g-0">
                          <div className="col-12 col-md-6 mxd-team-cards__item mxd-grid-item no-margin-desktop animate-card-3">
                            <div className="mxd-team-cards__media anim-uni-in-up">
                              <div className="mxd-team-cards__photo">
                                <Image
                                  alt="Jethro Oluwaseun Jerry"
                                  src="/img/team/800x920_team-06.webp"
                                  width={800}
                                  height={920}
                                />
                              </div>
                              <div className="mxd-team-cards__socials">
                                <AnimatedButton
                                  className="btn btn-anim tag tag-default tag-permanent"
                                  as="a"
                                  text="GitHub"
                                  href="https://github.com/kingjethro999"
                                  target="_blank"
                                />
                                <AnimatedButton
                                  className="btn btn-anim tag tag-default tag-permanent"
                                  as="a"
                                  text="LinkedIn"
                                  href="https://www.linkedin.com/in/king-jethro-jerry/"
                                  target="_blank"
                                />
                              </div>
                            </div>
                            <div className="mxd-team-cards__info">
                              <p className="mxd-team-cards__name t-large t-bright t-caption">
                                Jethro Oluwaseun Jerry
                              </p>
                              <p className="mxd-team-cards__position t-small t-medium t-140">
                                Software Engineer, AI &amp; Systems Builder
                              </p>
                            </div>
                          </div>
                          <div className="col-12 col-md-6 mxd-team-cards__item mxd-grid-item no-margin-desktop animate-card-3">
                            <div className="mxd-team-cards__media anim-uni-in-up">
                              <div className="mxd-team-cards__photo">
                                <Image
                                  alt="King Jethro Student Lecturer and Security Researcher"
                                  src="/img/team/800x920_team-05.webp"
                                  width={800}
                                  height={920}
                                />
                              </div>
                              <div className="mxd-team-cards__socials">
                                <AnimatedButton
                                  className="btn btn-anim tag tag-default tag-permanent"
                                  as="a"
                                  text="X / Twitter"
                                  href="https://x.com/IamKingJethro"
                                  target="_blank"
                                />
                                <AnimatedButton
                                  className="btn btn-anim tag tag-default tag-permanent"
                                  as="a"
                                  text="Hugging Face"
                                  href={PROFILE.huggingfaceUrl}
                                  target="_blank"
                                />
                              </div>
                            </div>
                            <div className="mxd-team-cards__info">
                              <p className="mxd-team-cards__name t-large t-bright t-caption">
                                Beyond the Terminal
                              </p>
                              <p className="mxd-team-cards__position t-small t-medium t-140">
                                Bug Bounty Researcher | Student Lecturer &amp;
                                Captain
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-4 mxd-team-cards__item mxd-grid-item no-margin animate-card-3">
                      <div className="mxd-team-cards__h2-block right-block">
                        <div className="mxd-section-title pre-grid">
                          <div className="container-fluid p-0">
                            <div className="row g-0">
                              <div className="col-12">
                                <div className="mxd-section-title__title">
                                  <RevealText as="h2" className="reveal-type">
                                    King Jethro
                                  </RevealText>
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mxd-section-title__descr">
                                  <p className="anim-uni-in-up">
                                    Engineering developer tools, autonomous AI
                                    workflows, and full-stack applications from
                                    Abuja to teams worldwide.
                                  </p>
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mxd-section-title__controls anim-uni-in-up">
                                  <AnimatedButton
                                    className="btn btn-anim btn-default btn-outline slide-right-up"
                                    text="View Resume"
                                    href="/resume"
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
              </div>
            </div>
          </div>
        </div>

        {/* Bug Bounty & Open-Weight AI Research */}
        <div
          id="security"
          className="mxd-section padding-pre-grid mobile-grid-s"
        >
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          Bug Bounty &amp; AI Research
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p
                          className="anim-uni-in-up"
                          style={{ marginBottom: "1.4rem" }}
                        >
                          Responsible disclosures verified across HackerOne and
                          Bugcrowd alongside open-weight model releases on
                          Hugging Face.
                        </p>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "1.4rem",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            src="/img/bounty/hackerone.svg"
                            alt="HackerOne"
                            width={32}
                            height={32}
                            className="kj-bounty-logo kj-tech-icon--invert-dark"
                          />
                          <Image
                            src="/img/bounty/bugcrowd.svg"
                            alt="Bugcrowd"
                            width={32}
                            height={32}
                            className="kj-bounty-logo"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mxd-block">
              <div className="container-fluid p-0">
                <div className="row g-0">
                  {BUG_BOUNTY_FINDINGS.map((bounty) => (
                    <div
                      key={bounty.company}
                      className="col-12 col-md-6 col-xl-3 mxd-grid-item"
                      style={{ marginBottom: "2.4rem" }}
                    >
                      <div
                        className="bg-base-tint radius-m padding-4"
                        style={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          gap: "1.6rem",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "1rem",
                              marginBottom: "1.6rem",
                            }}
                          >
                            <Image
                              src={bounty.logo}
                              alt={bounty.company}
                              width={96}
                              height={32}
                              className="kj-bounty-logo"
                            />
                            <span className="tag tag-default tag-outline">
                              {bounty.platform}
                            </span>
                          </div>
                          <h4 style={{ marginBottom: "0.6rem" }}>
                            {bounty.company}
                          </h4>
                          <p
                            className="t-large t-bright"
                            style={{ fontWeight: 700, marginBottom: "0.8rem" }}
                          >
                            {bounty.severitySummary}
                          </p>
                        </div>
                        <p className="t-small">{bounty.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mxd-block" style={{ marginTop: "3.2rem" }}>
              <div className="container-fluid p-0">
                <div className="row g-0">
                  {HF_MODELS.map((model) => (
                    <div
                      key={model.id}
                      className="col-12 col-xl-6 mxd-grid-item"
                      style={{ marginBottom: "2.4rem" }}
                    >
                      <div
                        className="mxd-model-card radius-m padding-4"
                        style={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          gap: "1.8rem",
                        }}
                      >
                        <div>
                          <p
                            className="t-small mxd-model-card__meta"
                            style={{ marginBottom: "0.6rem" }}
                          >
                            Base: {model.baseModel}
                          </p>
                          <h3
                            className="mxd-model-card__title"
                            style={{ marginBottom: "0.8rem" }}
                          >
                            {model.name}
                          </h3>
                          <p
                            className="t-large mxd-model-card__stat"
                            style={{ marginBottom: "1rem" }}
                          >
                            {model.downloadsLabel}
                          </p>
                          <p className="t-small mxd-model-card__body">
                            {model.summary}
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "1rem",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: "0.5rem",
                            }}
                          >
                            {model.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="tag tag-default tag-outline-opposite"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <AnimatedButton
                            text="View on Hugging Face"
                            className="btn btn-anim btn-default btn-small btn-additional slide-right-up"
                            href={model.url}
                            target="_blank"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </AnimatedButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Student Lecturer (2025-2026) */}
        <div
          id="teaching"
          className="mxd-section padding-pre-grid mobile-grid-s"
        >
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          {TEACHING_STORY.role}
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p
                          className="t-bright t-large anim-uni-in-up"
                          style={{ marginBottom: "1.2rem" }}
                        >
                          {TEACHING_STORY.institution} ({TEACHING_STORY.period})
                        </p>
                        <p className="t-small anim-uni-in-up">
                          {TEACHING_STORY.narrative}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mxd-block">
              <div className="kj-teaching-grid">
                <div className="bg-base-tint radius-m kj-teaching-stat">
                  <p
                    className="mxd-counter__number"
                    style={{
                      fontSize: "clamp(2.4rem, 3.2vw, 3.8rem)",
                      lineHeight: 1.05,
                    }}
                  >
                    2025-26
                  </p>
                  <p className="t-small">Student Lecturer tenure at Lincoln</p>
                </div>
                <div className="bg-base-tint radius-m kj-teaching-stat">
                  <p
                    className="mxd-counter__number"
                    style={{
                      fontSize: "clamp(2.6rem, 4vw, 4.4rem)",
                      lineHeight: 1,
                    }}
                  >
                    {TEACHING_STORY.studentsTaught}
                  </p>
                  <p className="t-small">
                    Students taught across {TEACHING_STORY.intakes} intakes
                  </p>
                </div>
                <div className="bg-base-tint radius-m kj-teaching-stat">
                  <p
                    className="mxd-counter__number"
                    style={{
                      fontSize: "clamp(2.6rem, 4vw, 4.4rem)",
                      lineHeight: 1,
                    }}
                  >
                    {TEACHING_STORY.passRate}
                  </p>
                  <p className="t-small">
                    Pass rate (grades {TEACHING_STORY.gradeRange})
                  </p>
                </div>
                <div className="bg-base-tint radius-m kj-teaching-stat">
                  <p
                    className="mxd-counter__number"
                    style={{
                      fontSize: "clamp(2.6rem, 4vw, 4.4rem)",
                      lineHeight: 1,
                    }}
                  >
                    9 hrs
                  </p>
                  <p className="t-small">
                    Weekly React &amp; RN practical labs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Athletics & Leadership */}
        <div
          id="athletics"
          className="mxd-section padding-pre-grid mobile-grid-s"
        >
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          Athletics, Captaincy &amp; Esports
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p className="anim-uni-in-up">
                          Competitive football, volleyball, captaincy, and
                          mobile esports records alongside software engineering.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mxd-block">
              <div className="mxd-res-list">
                {ATHLETICS_AND_LEADERSHIP.map((entry) => (
                  <div key={entry.title} className="mxd-res-list__item">
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                    <div className="mxd-res-list__content">
                      <div className="mxd-res-list__data">
                        <div className="mxd-res-list__title">
                          <h4 className="anim-uni-in-up">{entry.title}</h4>
                          <p className="mxd-res-list__source anim-uni-in-up">
                            {entry.roleOrOutcome}
                          </p>
                        </div>
                        <div className="mxd-res-list__descr anim-uni-in-up">
                          <p className="t-small">{entry.stats}</p>
                        </div>
                      </div>
                      <div className="mxd-res-list__year anim-uni-in-up">
                        <p>{entry.period}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          id="experience"
          className="mxd-section padding-pre-grid mobile-grid-s"
        >
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          Experience &amp; Education
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p className="anim-uni-in-up">
                          {EXPERIENCE.length} Roles
                        </p>
                        <p className="anim-uni-in-up">PSM I Certified</p>
                        <p className="anim-uni-in-up">BSc 300L | ND CSE</p>
                      </div>
                    </div>
                    <div className="col-12 col-xl-3 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrcontrols anim-uni-in-up">
                        <AnimatedButton
                          text="View Resume"
                          className="btn btn-anim btn-default btn-outline slide-right-up"
                          href="/resume"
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
              <div className="mxd-res-list">
                {EXPERIENCE.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="mxd-res-list__item"
                  >
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                    <div className="mxd-res-list__content">
                      <div className="mxd-res-list__data">
                        <div className="mxd-res-list__title">
                          <h4 className="anim-uni-in-up">{item.title}</h4>
                          <p className="mxd-res-list__source anim-uni-in-up">
                            {item.company} | {item.employment}
                          </p>
                        </div>
                        <div className="mxd-res-list__descr anim-uni-in-up">
                          {item.results.map((bullet, bIdx) => (
                            <p
                              key={bIdx}
                              className="t-small"
                              style={{ marginBottom: "0.8rem" }}
                            >
                              {bullet}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div className="mxd-res-list__year anim-uni-in-up">
                        <p>{item.time}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                  </div>
                ))}
                {EDUCATION.map((edu) => (
                  <div key={edu.school} className="mxd-res-list__item">
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                    <div className="mxd-res-list__content">
                      <div className="mxd-res-list__data">
                        <div className="mxd-res-list__title">
                          <h4 className="anim-uni-in-up">{edu.degree}</h4>
                          <p className="mxd-res-list__source anim-uni-in-up">
                            {edu.school}
                          </p>
                        </div>
                        <div className="mxd-res-list__descr anim-uni-in-up">
                          <p className="t-small">Focus: {edu.focus}</p>
                        </div>
                      </div>
                      <div className="mxd-res-list__year anim-uni-in-up">
                        <p>{edu.year}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                  </div>
                ))}
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.cert} className="mxd-res-list__item">
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                    <div className="mxd-res-list__content">
                      <div className="mxd-res-list__data">
                        <div className="mxd-res-list__title">
                          <h4 className="anim-uni-in-up">{cert.cert}</h4>
                          <p className="mxd-res-list__source anim-uni-in-up">
                            Certification · {cert.status}
                          </p>
                        </div>
                      </div>
                      <div className="mxd-res-list__year anim-uni-in-up">
                        <p>{cert.year}</p>
                      </div>
                    </div>
                    <div className="mxd-res-list__divider anim-uni-in-up" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Complete Technical Stack */}
        <div
          id="tech-stack"
          className="mxd-section padding-pre-grid mobile-grid-s"
        >
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-section-title">
                <div className="container-fluid p-0">
                  <div className="row g-0">
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrtitle anim-uni-in-up">
                        <RevealText as="h2" className="reveal-type">
                          Complete Tech Stack
                        </RevealText>
                      </div>
                    </div>
                    <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div className="mxd-section-title__hrdescr">
                        <p className="anim-uni-in-up">
                          Production languages, backend microservices, AI/ML
                          fine-tuning pipelines, databases, cloud DevOps, and
                          security testing tools used across shipped software.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mxd-block">
              <TechStackGrid />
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
                            text="All Works"
                            className="btn btn-anim btn-default btn-outline opposite slide-right-up"
                            href="/works"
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
                            reports (3 Critical)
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
                            Students taught at Lincoln (2025-2026, 88% pass
                            rate)
                          </p>
                        </div>
                        <div className="mxd-stats-cards__btngroup">
                          <AnimatedButton
                            text="Start a Project"
                            className="btn btn-anim btn-default btn-outline slide-right-down"
                            href="/contact"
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
                            &amp; shipped systems
                          </p>
                        </div>
                        <div className="mxd-stats-cards__btngroup">
                          <AnimatedButton
                            text="Works"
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
                          Open-weight models on Hugging Face, CLI developer
                          tooling, and systems software built in TypeScript, Go,
                          and Rust.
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
                            357 Downloads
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
                        href="/works/hauntview"
                      >
                        <BackgroundParallax className="mxd-blog-preview__image blog-preview-image-3 parallax-img-small" />
                        <div className="mxd-preview-hover">
                          <i className="mxd-preview-hover__icon">
                            <Image
                              alt="Open HauntView"
                              src="/img/icons/icon-eye.svg"
                              width={38}
                              height={21}
                            />
                          </i>
                        </div>
                        <div className="mxd-blog-preview__tags">
                          <span className="tag tag-default tag-permanent">
                            Playwright
                          </span>
                          <span className="tag tag-default tag-permanent">
                            WCAG + MCP
                          </span>
                        </div>
                      </Link>
                      <div className="mxd-blog-preview__data">
                        <Link
                          className="anim-uni-in-up"
                          href="/works/hauntview"
                        >
                          HauntView: <span>25-rite web fault &amp; audit</span>{" "}
                          engine
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <FaqSection />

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
