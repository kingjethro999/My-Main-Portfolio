import type { Metadata } from "next";
import React from "react";
import AnimatedButton from "@/components/animation/AnimatedButton";
import BackgroundParallax from "@/components/animation/BackgroundParallax";
import ContactForm from "@/components/other-pages/contact/ContactForm";
import Footer2 from "@/components/footers/Footer2";
import Image from "next/image";
import RevealText from "@/components/animation/RevealText";
import VelocityMarquee from "@/components/animation/VelocityMarquee";
import JsonLd from "@/components/seo/JsonLd";
import { PROFILE, SOCIALS } from "@/data/portfolio";
import {
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Jethro Oluwaseun Jerry (King Jethro) for full-stack web, AI systems, CLI tooling, or security collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={buildContactPageJsonLd()} />
      <main
        id="mxd-page-content"
        className="mxd-page-content inner-page-content"
      >
        <div className="mxd-section mxd-section-inner-headline padding-s-text-pre-form overflow-hidden">
          <div className="mxd-container grid-container">
            <div className="mxd-block loading-wrap">
              <div className="container-fluid px-0">
                <div className="row gx-0">
                  <div className="col-12 col-xl-2 mxd-grid-item no-margin">
                    <div className="mxd-block__name name-inner-headline">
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
                        <span>Contact</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-8 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__inner-headline loading__item">
                        <h1 className="inner-headline__title">
                          {"Let's talk"}
                          <br />
                          about your project!
                        </h1>
                        <a
                          className="btn btn-line-headline slide-right-up anim-no-delay"
                          href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
                        >
                          <span className="btn-caption">{PROFILE.email}</span>
                          <i className="ph-bold ph-arrow-up-right" />
                        </a>
                        <p className="inner-headline__text t-large t-bright loading__item">
                          Have a product idea, engineering role, or security
                          audit in mind? Reach out via the form below, email, or
                          WhatsApp for remote work worldwide.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ContactForm />
        <div className="mxd-section padding-grid-pre-mtext">
          <div className="mxd-container">
            <div className="mxd-divider">
              <BackgroundParallax className="mxd-divider__image divider-image-3 parallax-img" />
            </div>
          </div>
        </div>
        <div className="mxd-section padding-mtext">
          <div className="mxd-container fullwidth-container">
            <div className="mxd-block">
              <VelocityMarquee className="marquee marquee-right--gsap muted-extra">
                <div className="marquee__toright">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className="marquee__item one-line item-regular text"
                    >
                      <p className="marquee__text">Connect</p>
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
        <div className="mxd-section padding-pre-title">
          <div className="mxd-container">
            <div className="mxd-block">
              <div className="mxd-links-lines">
                {SOCIALS.slice(0, 5).map((social) => (
                  <div key={social.name} className="mxd-links-lines__item">
                    <div className="mxd-links-lines__divider anim-uni-in-up" />
                    <a
                      className="mxd-links-lines__link anim-uni-in-up"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h6 className="mxd-links-lines__title">{social.name}</h6>
                      <div className="mxd-links-lines__icon">
                        <i className="ph ph-arrow-up-right" />
                      </div>
                    </a>
                    <div className="mxd-links-lines__divider anim-uni-in-up" />
                  </div>
                ))}
                <div className="mxd-links-lines__item">
                  <div className="mxd-links-lines__divider anim-uni-in-up" />
                  <a
                    className="mxd-links-lines__link anim-uni-in-up"
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h6 className="mxd-links-lines__title">
                      Download Resume (PDF)
                    </h6>
                    <div className="mxd-links-lines__icon">
                      <i className="ph ph-arrow-up-right" />
                    </div>
                  </a>
                  <div className="mxd-links-lines__divider anim-uni-in-up" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mxd-section padding-default">
          <div className="mxd-container grid-container">
            <div className="mxd-block">
              <div className="container-fluid px-0">
                <div className="row gx-0">
                  <div className="col-12 col-xl-5 mxd-grid-item no-margin">
                    <div className="mxd-block__name">
                      <h2 className="reveal-type anim-uni-in-up">
                        {"Where I'm based"}
                      </h2>
                    </div>
                  </div>
                  <div className="col-12 col-xl-6 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__paragraph">
                        <p className="t-large t-bright anim-uni-in-up">
                          Working remotely with founders, startups, and
                          engineering teams worldwide from Abuja, Nigeria.
                        </p>
                        <div className="mxd-paragraph__lists">
                          <div className="container-fluid p-0">
                            <div className="row g-0">
                              <div className="col-12 col-md-6 col-xl-5 mxd-paragraph__lists-item">
                                <div className="mxd-paragraph__lists-title">
                                  <p className="t-large t-bright t-caption anim-uni-in-up">
                                    Location &amp; Availability
                                  </p>
                                </div>
                                <ul>
                                  <li className="anim-uni-in-up">
                                    <p>
                                      Abuja, Federal Capital Territory
                                      <br />
                                      Nigeria
                                      <br />
                                      {PROFILE.timezone}
                                    </p>
                                  </li>
                                </ul>
                                <ul>
                                  <li className="anim-uni-in-up">
                                    <a href={PROFILE.phoneHref}>
                                      {PROFILE.phone}
                                    </a>
                                  </li>
                                  <li className="anim-uni-in-up">
                                    <a
                                      href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
                                    >
                                      {PROFILE.email}
                                    </a>
                                  </li>
                                </ul>
                              </div>
                              <div className="col-12 col-md-6 col-xl-5 mxd-paragraph__lists-item">
                                <div className="mxd-paragraph__lists-title">
                                  <p className="t-large t-bright t-caption anim-uni-in-up">
                                    Direct Channels
                                  </p>
                                </div>
                                <ul>
                                  <li className="anim-uni-in-up">
                                    <a
                                      href={PROFILE.whatsapp}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      WhatsApp Direct
                                    </a>
                                  </li>
                                  <li className="anim-uni-in-up">
                                    <a
                                      href="https://github.com/kingjethro999"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      GitHub ({PROFILE.handle})
                                    </a>
                                  </li>
                                  <li className="anim-uni-in-up">
                                    <a
                                      href={PROFILE.resumeUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resume PDF
                                    </a>
                                  </li>
                                </ul>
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
                        Explore shipped products &amp; code
                      </RevealText>
                    </p>
                    <div className="mxd-promo__controls anim-uni-in-up">
                      <AnimatedButton
                        text="All Works"
                        className="btn btn-anim btn-default btn-large btn-additional slide-right-up"
                        href="/works"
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
