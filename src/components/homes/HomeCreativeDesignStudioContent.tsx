import React from "react";
import AnimatedButton from "@/components/animation/AnimatedButton";
import Awards from "@/components/common/Awards";
import BackgroundParallax from "@/components/animation/BackgroundParallax";
import Footer2 from "@/components/footers/Footer2";
import Image from "next/image";
import Link from "next/link";
import RevealText from "@/components/animation/RevealText";
import StackCards from "@/components/animation/StackCards";
import VelocityMarquee from "@/components/animation/VelocityMarquee";

const HERO_MARQUEE_TAGS = [
  "next.js",
  "ai agents",
  "typescript",
  "react native",
  "systems",
  "go & rust",
  "developer tools",
  "security",
  "ui/ux",
  "full-stack",
  "open source",
];

export default function HomeCreativeDesignStudioContent() {
  return (
    <>
      <div className="mxd-page-bg hero-04-bg loading__fade">
        <div className="hero-04-bg__obj-01" data-speed="0.5">
          <Image
            className="mxd-move"
            alt="Background accent"
            src="/img/hero/05_hero-img.webp"
            width={800}
            height={800}
          />
        </div>
        <div className="hero-04-bg__obj-02" data-speed="0.7">
          <Image
            className="mxd-move"
            alt="Background accent"
            src="/img/hero/05_hero-img.webp"
            width={800}
            height={800}
          />
        </div>
      </div>
      <main id="mxd-page-content" className="mxd-page-content">
        <div className="mxd-section mxd-hero-section padding-pre-stack">
          <div className="mxd-hero-04">
            <div className="mxd-hero-04__wrap overflow-hidden loading-wrap">
              <div className="container-fluid p-0">
                <div className="row g-0 flex-column flex-xl-row">
                  <div className="col-12 col-xl-3 order-2 order-xl-1 mxd-hero-04__left mxd-grid-item no-margin">
                    <div className="mxd-hero-04__imageblock loading__item">
                      <div className="hero-04-imageblock__btn">
                        <Link
                          className="btn btn-round btn-round-medium btn-base slide-right-up anim-no-delay"
                          href="/about"
                          aria-label="About King Jethro"
                        >
                          <i className="ph-bold ph-arrow-up-right" />
                        </Link>
                      </div>
                      <Image
                        className="mxd-rotate-slow"
                        alt="Machined octagonal studio emblem"
                        src="/img/hero/04_hero-img.webp"
                        width={501}
                        height={500}
                      />
                      <p>Systems, AI &amp; Security</p>
                    </div>
                    <div className="mxd-hero-04__aboutblock loading__item">
                      <p>
                        I train open-weight AI models, engineer web and CLI
                        systems, and disclose production vulnerabilities on
                        HackerOne and Bugcrowd.
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-9 order-1 order-xl-2 mxd-hero-04__right mxd-grid-item no-margin">
                    <div className="mxd-hero-04__headline">
                      <div className="hero-04-headline__avatars loading__item">
                        <div className="mxd-avatars-group">
                          <div className="mxd-avatars">
                            <div className="mxd-avatars__item small">
                              <Image
                                alt="King Jethro portrait"
                                src="/img/avatars/300x300_ava-02.webp"
                                width={300}
                                height={300}
                              />
                            </div>
                            <div className="mxd-avatars__item small bg-base-opp">
                              <svg
                                className="mxd-avatars__icon small"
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
                                      ".icon-star { fill: var(--additional); }",
                                  }}
                                />
                                <path
                                  className="icon-star"
                                  d="M58.9,28.9c0,0-9.1,0.1-12.1,0c-1.3,0-5.3-0.5-5.3-0.5c-1.7-0.2-3.4-0.7-4.8-1.7c-1.4-1-2.7-2.3-3.6-3.7 c-0.8-1.3-1.3-2.7-1.5-4.2c0,0-0.4-3.3-0.5-4.4c-0.2-3.3,0-13.1,0-13.1c0-0.6-0.5-1.1-1.1-1.1s-1.1,0.5-1.1,1.1 c0,0,0.2,9.8,0,13.1c0,1.1-0.5,4.4-0.5,4.4c-0.2,1.5-0.6,3-1.5,4.2c-0.9,1.5-2.2,2.7-3.6,3.7s-3,1.5-4.7,1.7c0,0-3.7,0.4-5,0.5 c-3.1,0.2-12.5,0-12.5,0C0.5,28.9,0,29.4,0,30s0.5,1.1,1.1,1.1c0,0,9.4-0.2,12.5,0c1.2,0,5,0.5,5,0.5c1.7,0.2,3.3,0.7,4.7,1.7 c1.3,0.9,2.4,2,3.3,3.3c1,1.4,1.5,3.1,1.7,4.8c0,0,0.4,3.9,0.5,5.2c0.1,3,0,12.2,0,12.2c0,0.6,0.5,1.1,1.1,1.1s1.1-0.5,1.1-1.1 c0,0-0.1-9.2,0-12.2c0-1.3,0.5-5.2,0.5-5.2c0.2-1.7,0.7-3.4,1.7-4.8c0.9-1.3,2-2.4,3.3-3.3c1.4-1,3.1-1.5,4.8-1.7 c0,0,3.9-0.4,5.3-0.5c3-0.1,12.1,0,12.1,0c0.6,0,1.1-0.5,1.1-1.1s-0.5-1.1-1.1-1.1l0,0L58.9,28.9z"
                                />
                              </svg>
                            </div>
                            <div className="mxd-avatars__item small">
                              <Image
                                alt="Jethro Oluwaseun Jerry headphones portrait"
                                src="/img/avatars/300x300_ava-01.webp"
                                width={300}
                                height={300}
                              />
                            </div>
                          </div>
                          <div className="mxd-avatars-group__text">
                            <p>
                              310+ HF model downloads &amp;
                              <br />
                              <Link href="/about#security" scroll={false}>
                                verified HackerOne / Bugcrowd reports
                              </Link>
                            </p>
                          </div>
                        </div>
                      </div>
                      <h1 className="hero-04-title">
                        <span className="hero-04-title__row loading__item">
                          <em className="hero-04-title__item">Code, AI and</em>
                        </span>
                        <span className="hero-04-title__row loading__item">
                          <em className="hero-04-title__item title-item-image">
                            <svg
                              className="mxd-pulse"
                              xmlns="http://www.w3.org/2000/svg"
                              version="1.1"
                              viewBox="0 0 20 20"
                            >
                              <path d="M19.6,9.6h-3.9c-.4,0-1.8-.2-1.8-.2-.6,0-1.1-.2-1.6-.6-.5-.3-.9-.8-1.2-1.2-.3-.4-.4-.9-.5-1.4,0,0,0-1.1-.2-1.5V.4c0-.2-.2-.4-.4-.4s-.4.2-.4.4v4.4c0,.4-.2,1.5-.2,1.5,0,.5-.2,1-.5,1.4-.3.5-.7.9-1.2,1.2s-1,.5-1.6.6c0,0-1.2,0-1.7.2H.4c-.2,0-.4.2-.4.4s.2.4.4.4h4.1c.4,0,1.7.2,1.7.2.6,0,1.1.2,1.6.6.4.3.8.7,1.1,1.1.3.5.5,1,.6,1.6,0,0,0,1.3.2,1.7v4.1c0,.2.2.4.4.4s.4-.2.4-.4v-4.1c0-.4.2-1.7.2-1.7,0-.6.2-1.1.6-1.6.3-.4.7-.8,1.1-1.1.5-.3,1-.5,1.6-.6,0,0,1.3,0,1.8-.2h3.9c.2,0,.4-.2.4-.4s-.2-.4-.4-.4h0Z" />
                            </svg>
                          </em>
                          <em className="hero-04-title__item">systems craft</em>
                        </span>
                      </h1>
                    </div>
                    <div className="mxd-hero-04__descr">
                      <div className="mxd-paragraph__lists">
                        <div className="container-fluid p-0">
                          <div className="row g-0">
                            <div className="col-6 col-xl-5 loading__item">
                              <ul>
                                <li>
                                  <p className="t-small">
                                    Systems &amp; CTO Lead
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small">
                                    Fintech &amp; WIZZY AI
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small">AI Agents &amp; MCP</p>
                                </li>
                                <li>
                                  <p className="t-small">Mobile Apps (Expo)</p>
                                </li>
                                <li>
                                  <p className="t-small">Developer Tools</p>
                                </li>
                                <li>
                                  <p className="t-small">Bug Bounty AppSec</p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-6 col-xl-5 loading__item">
                              <ul>
                                <li>
                                  <p className="t-small">Next.js &amp; React</p>
                                </li>
                                <li>
                                  <p className="t-small">TypeScript &amp; Go</p>
                                </li>
                                <li>
                                  <p className="t-small">Python &amp; Rust</p>
                                </li>
                                <li>
                                  <p className="t-small">
                                    PostgreSQL &amp; Mongo
                                  </p>
                                </li>
                                <li>
                                  <p className="t-small">Docker &amp; Cloud</p>
                                </li>
                                <li>
                                  <p className="t-small">
                                    React Native &amp; Figma
                                  </p>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 order-3 mxd-hero-04__marquee mxd-grid-item">
                    <div className="hero-04-marquee">
                      <VelocityMarquee className="marquee marquee-right--gsap">
                        {HERO_MARQUEE_TAGS.map((label, idx) => (
                          <div
                            key={idx}
                            className="marquee__item item-regular text"
                          >
                            <p>{label}</p>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              version="1.1"
                              viewBox="0 0 20 20"
                            >
                              <path d="M19.6,9.6h-3.9c-.4,0-1.8-.2-1.8-.2-.6,0-1.1-.2-1.6-.6-.5-.3-.9-.8-1.2-1.2-.3-.4-.4-.9-.5-1.4,0,0,0-1.1-.2-1.5V.4c0-.2-.2-.4-.4-.4s-.4.2-.4.4v4.4c0,.4-.2,1.5-.2,1.5,0,.5-.2,1-.5,1.4-.3.5-.7.9-1.2,1.2s-1,.5-1.6.6c0,0-1.2,0-1.7.2H.4c-.2,0-.4.2-.4.4s.2.4.4.4h4.1c.4,0,1.7.2,1.7.2.6,0,1.1.2,1.6.6.4.3.8.7,1.1,1.1.3.5.5,1,.6,1.6,0,0,0,1.3.2,1.7v4.1c0,.2.2.4.4.4s.4-.2.4-.4v-4.1c0-.4.2-1.7.2-1.7,0-.6.2-1.1.6-1.6.3-.4.7-.8,1.1-1.1.5-.3,1-.5,1.6-.6,0,0,1.3,0,1.8-.2h3.9c.2,0,.4-.2.4-.4s-.2-.4-.4-.4h0Z" />
                            </svg>
                          </div>
                        ))}
                      </VelocityMarquee>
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
                <StackCards
                  stackName="projects-stack"
                  className="stack-wrapper in-content-stack"
                >
                  <Link
                    className="mxd-projects-stack__inner justify-end"
                    href="/works/moxie-learn"
                  >
                    <div className="mxd-projects-stack__image">
                      <Image
                        className="mobile"
                        alt="Moxie Learn and Open Weights"
                        src="/img/works/preview/1080x1920_prv-01.webp"
                        width={1080}
                        height={1920}
                      />
                      <Image
                        className="desktop"
                        alt="Moxie Learn and Open Weights"
                        src="/img/works/preview/1920x1080_prv-01.webp"
                        width={1920}
                        height={1080}
                      />
                    </div>
                    <div className="mxd-projects-stack__title">
                      <h2 className="permanent-light">
                        Moxie Learn &amp; AI Models
                      </h2>
                    </div>
                    <div className="mxd-projects-stack__tags">
                      <span className="tag tag-default tag-permanent">
                        Qwen3-14B
                      </span>
                      <span className="tag tag-default tag-permanent">
                        357 Monthly Downloads
                      </span>
                      <span className="tag tag-default tag-permanent">
                        Next.js
                      </span>
                    </div>
                  </Link>
                  <Link
                    className="mxd-projects-stack__inner justify-end"
                    href="/works/prompt-dock"
                  >
                    <div className="mxd-projects-stack__image">
                      <Image
                        className="mobile"
                        alt="Prompt Dock Preview"
                        src="/img/works/preview/1080x1920_prv-07.webp"
                        width={1080}
                        height={1920}
                      />
                      <Image
                        className="desktop"
                        alt="Prompt Dock Preview"
                        src="/img/works/preview/1920x1080_prv-07.webp"
                        width={1920}
                        height={1080}
                      />
                    </div>
                    <div className="mxd-projects-stack__title">
                      <h2 className="permanent-light">Prompt Dock</h2>
                    </div>
                    <div className="mxd-projects-stack__tags">
                      <span className="tag tag-default tag-permanent">
                        Local-First
                      </span>
                      <span className="tag tag-default tag-permanent">
                        NVIDIA &amp; Groq
                      </span>
                      <span className="tag tag-default tag-permanent">
                        TypeScript
                      </span>
                    </div>
                  </Link>
                  <Link
                    className="mxd-projects-stack__inner justify-end"
                    href="/works/hauntview"
                  >
                    <div className="mxd-projects-stack__image">
                      <Image
                        className="mobile"
                        alt="HauntView Preview"
                        src="/img/works/preview/1080x1920_prv-03.webp"
                        width={1080}
                        height={1920}
                      />
                      <Image
                        className="desktop"
                        alt="HauntView Preview"
                        src="/img/works/preview/1920x1080_prv-03.webp"
                        width={1920}
                        height={1080}
                      />
                    </div>
                    <div className="mxd-projects-stack__title">
                      <h2 className="permanent-light">HauntView</h2>
                    </div>
                    <div className="mxd-projects-stack__tags">
                      <span className="tag tag-default tag-permanent">
                        25 Fault Rites
                      </span>
                      <span className="tag tag-default tag-permanent">
                        Playwright
                      </span>
                      <span className="tag tag-default tag-permanent">
                        WCAG + MCP
                      </span>
                    </div>
                  </Link>
                  <Link
                    className="mxd-projects-stack__inner justify-end"
                    href="/works/zelthia"
                  >
                    <div className="mxd-projects-stack__image">
                      <Image
                        className="mobile"
                        alt="Zelthia Preview"
                        src="/img/works/preview/1080x1920_prv-04.webp"
                        width={1080}
                        height={1920}
                      />
                      <Image
                        className="desktop"
                        alt="Zelthia Preview"
                        src="/img/works/preview/1920x1080_prv-04.webp"
                        width={1920}
                        height={1080}
                      />
                    </div>
                    <div className="mxd-projects-stack__title">
                      <h2 className="permanent-light">Zelthia Care</h2>
                    </div>
                    <div className="mxd-projects-stack__tags">
                      <span className="tag tag-default tag-permanent">
                        Next.js
                      </span>
                      <span className="tag tag-default tag-permanent">
                        FDA Clinical Data
                      </span>
                      <span className="tag tag-default tag-permanent">
                        AI Triage
                      </span>
                    </div>
                  </Link>
                </StackCards>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-pre-grid">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="container-fluid px-0">
                <div className="row gx-0">
                  <div className="col-12 col-xl-5 mxd-grid-item no-margin">
                    <div className="mxd-block__name">
                      <RevealText
                        as="h2"
                        className="reveal-type anim-uni-in-up"
                      >
                        Approach and philosophy
                      </RevealText>
                    </div>
                  </div>
                  <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__paragraph">
                        <p className="t-large t-bright anim-uni-in-up">
                          I build software from first principles: open-weight AI
                          models on Hugging Face, CLI developer tooling in Go
                          and Rust, full-stack web apps, and verified bug bounty
                          reports on HackerOne and Bugcrowd.
                        </p>
                        <div className="mxd-paragraph__lists">
                          <div className="container-fluid p-0">
                            <div className="row g-0">
                              <div className="col-6 col-xl-5">
                                <ul>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      98% Code Coverage
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      95+ Lighthouse
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      40% Lower Latency
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      10k+ Users Served
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      CI/CD Automation
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      Agile Scrum (PSM I)
                                    </p>
                                  </li>
                                </ul>
                              </div>
                              <div className="col-6 col-xl-5">
                                <ul>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      Web Architecture
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      Mobile (Expo)
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      AI &amp; LLMs
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      MCP &amp; CLIs
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">
                                      3D &amp; WebGL
                                    </p>
                                  </li>
                                  <li>
                                    <p className="anim-uni-in-up">Bug Bounty</p>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mxd-paragraph__controls anim-uni-in-up">
                          <AnimatedButton
                            text="About & Resume"
                            className="btn btn-anim btn-default btn-outline slide-right-up"
                            href="/about"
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
        <div className="mxd-section overflow-hidden padding-pre-title">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="mxd-services-cards">
                <div className="container-fluid px-0">
                  <div className="row gx-0">
                    <div className="col-12 col-xl-7 mxd-services-cards__item mxd-grid-item anim-uni-scale-in-right">
                      <div className="mxd-services-cards__inner align-end bg-base-opp radius-l padding-5x4">
                        <div className="mxd-services-cards__controls">
                          <Link
                            className="btn btn-round btn-round-large btn-additional slide-right-up anim-no-delay"
                            href="/works/moxie-learn"
                            aria-label="View AI models and Hugging Face research"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </Link>
                        </div>
                        <div className="mxd-services-cards__title">
                          <p className="opposite anim-uni-in-up">
                            Open-Weight AI &amp; Models
                          </p>
                        </div>
                        <div className="mxd-services-cards__info">
                          <div className="mxd-services-cards__tags">
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Moxie0.2-14B (357/mo)
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Moxie0.1 (267/mo)
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              PyTorch
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              MCP
                            </span>
                          </div>
                          <p className="t-opposite anim-uni-in-up">
                            Fine-tuned open-weight language models published on
                            Hugging Face alongside local-first AI tools like
                            Prompt Dock and Moxie Learn.
                          </p>
                        </div>
                        <div className="mxd-services-cards__image mxd-services-cards-image-1">
                          <Image
                            alt="Open-Weight AI Models"
                            src="/img/illustrations/800x800_service-image-01.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-5 mxd-services-cards__item mxd-grid-item anim-uni-scale-in-left">
                      <div className="mxd-services-cards__inner align-end bg-accent radius-l padding-5x4">
                        <div className="mxd-services-cards__controls">
                          <Link
                            className="btn btn-round btn-round-large btn-base slide-right-up anim-no-delay"
                            href="/about#security"
                            scroll={false}
                            aria-label="View HackerOne and Bugcrowd disclosures"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </Link>
                        </div>
                        <div className="mxd-services-cards__title">
                          <p className="opposite anim-uni-in-up">
                            Security &amp; Bug Bounty
                          </p>
                        </div>
                        <div className="mxd-services-cards__info">
                          <div className="mxd-services-cards__tags">
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Mercado Libre (2 Crit)
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Arc.io (1 Crit, 1 Med)
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              PayPal
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Supabase
                            </span>
                          </div>
                          <p className="t-opposite anim-uni-in-up">
                            Verified vulnerability disclosures across HackerOne
                            and Bugcrowd alongside deterministic WCAG and fault
                            verification with HauntView.
                          </p>
                        </div>
                        <div className="mxd-services-cards__image mxd-services-cards-image-2">
                          <Image
                            alt="Security and Bug Bounty Research"
                            src="/img/illustrations/800x800_service-image-02.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 mxd-services-cards__item mxd-grid-item anim-uni-scale-in">
                      <div className="mxd-services-cards__inner justify-between bg-base-tint radius-l padding-5x4">
                        <div className="mxd-services-cards__controls">
                          <Link
                            className="btn btn-round btn-round-large btn-opposite slide-right-up anim-no-delay"
                            href="/works"
                            aria-label="View developer tools and languages"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </Link>
                        </div>
                        <div className="mxd-services-cards__title width-60">
                          <p className="anim-uni-in-up">
                            Developer Tools, Compilers &amp; CLIs
                          </p>
                        </div>
                        <div className="mxd-services-cards__info width-60">
                          <div className="mxd-services-cards__tags">
                            <span className="tag tag-default tag-outline anim-uni-in-up">
                              Dev Marketplace (216+ Skills)
                            </span>
                            <span className="tag tag-default tag-outline anim-uni-in-up">
                              Sayn (Rust)
                            </span>
                            <span className="tag tag-default tag-outline anim-uni-in-up">
                              GOO (Go)
                            </span>
                            <span className="tag tag-default tag-outline anim-uni-in-up">
                              Zyrk &amp; unixsr
                            </span>
                          </div>
                          <p className="anim-uni-in-up">
                            Systems and developer infrastructure built from
                            scratch: an instruction-first Rust language, a Go
                            terminal agent, a CAS package manager, and dual
                            JS/Python HTTP clients.
                          </p>
                        </div>
                        <div className="mxd-services-cards__image mxd-services-cards-image-3">
                          <Image
                            className="image-1"
                            alt="Developer Tools and CLI Systems"
                            src="/img/illustrations/800x800_service-image-03.webp"
                            width={800}
                            height={800}
                          />
                          <Image
                            className="image-2"
                            alt="Developer Tools and CLI Systems"
                            src="/img/illustrations/800x800_service-image-03.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-5 mxd-services-cards__item mxd-grid-item anim-uni-scale-in-right">
                      <div className="mxd-services-cards__inner justify-end bg-base-opp radius-l padding-5x4">
                        <div className="mxd-services-cards__controls">
                          <Link
                            className="btn btn-round btn-round-large btn-additional slide-right-up anim-no-delay"
                            href="/works/witty-fintech-wizzy-ai"
                            aria-label="View full-stack fintech and 3D apps"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </Link>
                        </div>
                        <div className="mxd-services-cards__title">
                          <p className="opposite anim-uni-in-up">
                            Fintech, Full-Stack
                            <br />
                            &amp; CTO Systems
                          </p>
                        </div>
                        <div className="mxd-services-cards__info">
                          <div className="mxd-services-cards__tags">
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              WITTY &amp; WIZZY AI
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Go &amp; FastAPI
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              Next.js
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              React Native
                            </span>
                          </div>
                          <p className="t-opposite anim-uni-in-up">
                            Production crypto, USDC, and arbitrage fintech
                            architecture at WITTY Technology, CTO delivery at
                            Swift AI Recruit and 7EVEN Corp, plus Android Kotlin
                            and 3D tools.
                          </p>
                        </div>
                        <div className="mxd-services-cards__image mxd-services-cards-image-4">
                          <Image
                            alt="Full-Stack Fintech and CTO Systems"
                            src="/img/illustrations/800x800_service-image-04.webp"
                            width={800}
                            height={800}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-xl-7 mxd-services-cards__item mxd-grid-item anim-uni-scale-in-left">
                      <div className="mxd-services-cards__inner justify-between bg-accent radius-l padding-5x4">
                        <div className="mxd-services-cards__controls">
                          <Link
                            className="btn btn-round btn-round-large btn-base slide-right-up anim-no-delay"
                            href="/about#teaching"
                            scroll={false}
                            aria-label="Read teaching and athletics record"
                          >
                            <i className="ph-bold ph-arrow-up-right" />
                          </Link>
                        </div>
                        <div className="mxd-services-cards__title width-70">
                          <p className="opposite anim-uni-in-up">
                            Student Lecturer (2025-2026)
                            <br />
                            &amp; Team Captaincy
                          </p>
                        </div>
                        <div className="mxd-services-cards__info width-70">
                          <div className="mxd-services-cards__tags">
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              70+ Students
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              88% Pass Rate
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              U-15 Captain
                            </span>
                            <span className="tag tag-default tag-outline-opposite anim-uni-in-up">
                              2x Sports Week
                            </span>
                          </div>
                          <p className="t-opposite anim-uni-in-up">
                            Lectured React.js and React Native at Lincoln
                            College Abuja (2025-2026) across three intakes,
                            alongside championship football and volleyball
                            leadership.
                          </p>
                        </div>
                        <div className="mxd-services-cards__image mxd-services-cards-image-5">
                          <Image
                            alt="Studio Hardware Cluster"
                            src="/img/illustrations/800x800_service-image-05.webp"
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
        <Awards />
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee className="marquee marquee-right--gsap">
                <div className="marquee__item one-line item-vertical has-caption padding-4">
                  <div className="mxd-section-title no-margin">
                    <div className="container-fluid p-0">
                      <div className="row g-0">
                        <div className="col-12">
                          <div className="mxd-section-title__descr">
                            <p>
                              Shipped
                              <br />
                              in public
                            </p>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="mxd-section-title__controls">
                            <AnimatedButton
                              text="All Works"
                              className="btn btn-anim btn-default btn-outline opposite slide-right-up"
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
                <div className="marquee__item one-line item-vertical image">
                  <Link className="marquee__link" href="/about">
                    <Image
                      alt="King Jethro portrait"
                      src="/img/team/800x920_team-01.webp"
                      width={800}
                      height={920}
                    />
                  </Link>
                </div>
                <div className="marquee__item one-line item-vertical image">
                  <Link className="marquee__link" href="/works/moxie-learn">
                    <Image
                      alt="Moxie Learn preview"
                      src="/img/team/800x920_team-02.webp"
                      width={800}
                      height={920}
                    />
                  </Link>
                </div>
                <div className="marquee__item one-line item-vertical has-caption padding-4">
                  <div className="mxd-section-title no-margin">
                    <div className="container-fluid p-0">
                      <div className="row g-0">
                        <div className="col-12">
                          <div className="mxd-section-title__descr">
                            <p>
                              Built for
                              <br />
                              builders
                            </p>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="mxd-section-title__controls">
                            <AnimatedButton
                              text="All Works"
                              className="btn btn-anim btn-default btn-outline opposite slide-right-up"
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
                <div className="marquee__item one-line item-vertical image">
                  <Link className="marquee__link" href="/works/prompt-dock">
                    <Image
                      alt="Prompt Dock preview"
                      src="/img/team/800x920_team-03.webp"
                      width={800}
                      height={920}
                    />
                  </Link>
                </div>
                <div className="marquee__item one-line item-vertical image">
                  <Link className="marquee__link" href="/works/hauntview">
                    <Image
                      alt="HauntView preview"
                      src="/img/team/800x920_team-04.webp"
                      width={800}
                      height={920}
                    />
                  </Link>
                </div>
              </VelocityMarquee>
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
                          Recent CLI tools, open-weight language models, and
                          verification software shipped cleanly with open source
                          code.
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
                        href="/works/dev-marketplace"
                      >
                        <BackgroundParallax className="mxd-blog-preview__image blog-preview-image-2 parallax-img-small" />
                        <div className="mxd-preview-hover">
                          <i className="mxd-preview-hover__icon">
                            <Image
                              alt="Open Dev Marketplace"
                              src="/img/icons/icon-eye.svg"
                              width={38}
                              height={21}
                            />
                          </i>
                        </div>
                        <div className="mxd-blog-preview__tags">
                          <span className="tag tag-default tag-permanent">
                            CLI
                          </span>
                          <span className="tag tag-default tag-permanent">
                            216+ Skills
                          </span>
                        </div>
                      </Link>
                      <div className="mxd-blog-preview__data">
                        <Link
                          className="anim-uni-in-up"
                          href="/works/dev-marketplace"
                        >
                          Dev Marketplace: <span>216+ agent skills</span> via
                          CLI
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
