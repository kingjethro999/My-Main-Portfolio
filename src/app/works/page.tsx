import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import AnimatedButton from "@/components/animation/AnimatedButton";
import RevealText from "@/components/animation/RevealText";
import Footer2 from "@/components/footers/Footer2";
import WorksCatalog from "@/components/works/WorksCatalog";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWorksCollectionJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Works & Open Source",
  description:
    "Explore open-weight AI models, developer CLI tooling, web platforms, security testing engines, and systems projects shipped by King Jethro.",
  path: "/works",
  keywords: [
    "King Jethro Projects",
    "WITTY Fintech",
    "Moxie Learn",
    "Prompt Dock",
    "GOO CLI",
    "HauntView",
    "Sayn Language",
    "Zyrk",
    "Dev Marketplace",
  ],
});

export default function WorksSimplePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Works", path: "/works" },
        ])}
      />
      <JsonLd data={buildWorksCollectionJsonLd()} />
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
                        <span>Works</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-12 col-xl-10 mxd-grid-item no-margin">
                    <div className="mxd-block__content">
                      <div className="mxd-block__inner-headline">
                        <h1 className="inner-headline__title loading__item">
                          Shipped products &amp; open-source systems
                        </h1>
                        <p className="inner-headline__text t-large t-bright loading__item">
                          Shipped AI models, CLI developer tooling, security
                          verification software, and full-stack platforms with
                          live deployments and open source code.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <WorksCatalog />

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
                        {"Have something bold to build?"}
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
