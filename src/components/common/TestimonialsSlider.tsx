"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Parallax, Autoplay } from "swiper/modules";
import testimonialsData from "@/data/testimonials.json";
import RevealText from "@/components/animation/RevealText";
import AnimatedButton from "@/components/animation/AnimatedButton";

export default function TestimonialsSlider() {
  return (
    <div className="mxd-section padding-grid-pre-mtext">
      <div className="mxd-container no-padding-container">
        <div className="mxd-block">
          <div className="container-fluid px-0">
            <div className="row gx-0">
              <div className="col-12 col-xl-5">
                <div className="mxd-container grid-container">
                  <div className="mxd-block">
                    <div className="mxd-section-title no-margin-desktop">
                      <div className="container-fluid p-0">
                        <div className="row g-0">
                          <div className="col-12 mxd-grid-item no-margin">
                            <div className="mxd-section-title__title anim-uni-in-up">
                              <RevealText as="h2" className="reveal-type">
                                Security &amp; research record
                              </RevealText>
                            </div>
                          </div>
                          <div className="col-12 mxd-grid-item no-margin">
                            <div className="mxd-section-title__descr">
                              <p className="anim-uni-in-up">
                                Verified bug bounty disclosures across HackerOne
                                and Bugcrowd alongside open-weight AI releases
                                on Hugging Face.
                              </p>
                            </div>
                          </div>
                          <div className="col-12 mxd-grid-item no-margin">
                            <div className="mxd-section-title__controls anim-uni-in-up">
                              <AnimatedButton
                                text="Security & Bio"
                                className="btn btn-anim btn-default btn-outline slide-right-up"
                                href="/about#security"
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
              <div className="col-12 col-xl-7">
                <div className="testimonials-slider overflow-hidden anim-uni-in-up">
                  <Swiper
                    className="swiper-testimonials"
                    slidesPerView="auto"
                    grabCursor={true}
                    spaceBetween={30}
                    autoplay={{ delay: 3000 }}
                    speed={1000}
                    loop={true}
                    parallax={true}
                    pagination={{
                      el: ".swiper-pagination",
                      type: "fraction",
                    }}
                    navigation={{
                      nextEl: ".swiper-button-next",
                      prevEl: ".swiper-button-prev",
                    }}
                    modules={[Navigation, Pagination, Parallax, Autoplay]}
                  >
                    {testimonialsData.map((item, index) => (
                      <SwiperSlide key={index} className="swiper-slide">
                        <div className="mxd-testimonials-card bg-base-tint radius-m">
                          <div className="mxd-testimonials-card__content">
                            <div className="mxd-testimonials-card__media anim-uni-in-up">
                              <div className="mxd-testimonials-card__photo">
                                <Image
                                  alt={item.authorName}
                                  src={item.authorPhoto}
                                  width={item.authorPhotoWidth}
                                  height={item.authorPhotoHeight}
                                />
                              </div>
                              <div className="mxd-testimonials-card__company">
                                <span className="bounty-logo-badge">
                                  <Image
                                    alt={item.authorCompany}
                                    src={item.companyLogo}
                                    width={item.companyLogoWidth}
                                    height={item.companyLogoHeight}
                                    style={{ maxHeight: "28px", width: "auto" }}
                                  />
                                </span>
                              </div>
                            </div>
                            <div className="mxd-testimonials-card__text">
                              <p className="anim-uni-in-up">{item.text}</p>
                              <AnimatedButton
                                text="View Record"
                                className="btn btn-anim btn-default btn-small btn-outline slide-right-up anim-uni-in-up"
                                href={item.projectPage}
                                target={
                                  item.projectPage.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                              >
                                <i className="ph ph-arrow-up-right" />
                              </AnimatedButton>
                            </div>
                          </div>
                          <div className="mxd-testimonials-card__author">
                            <h5 className="mxd-testimonials-card__name anim-uni-in-up">
                              {item.authorName}
                            </h5>
                            <p className="mxd-testimonials-card__position t-small anim-uni-in-up">
                              {item.authorPosition}{" "}
                              <a
                                href={item.authorCompanyUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {item.authorCompany}
                              </a>
                            </p>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                    <div className="swiper-button-prev mxd-slider-btn mxd-slider-btn-round-prev animate-card-2">
                      <a
                        className="btn btn-round btn-round-small btn-outline slide-left anim-no-delay"
                        href="#"
                      >
                        <i className="ph ph-arrow-left" />
                      </a>
                    </div>
                    <div className="swiper-button-next mxd-slider-btn mxd-slider-btn-round-next animate-card-2">
                      <a
                        className="btn btn-round btn-round-small btn-outline slide-right anim-no-delay"
                        href="#"
                      >
                        <i className="ph ph-arrow-right" />
                      </a>
                    </div>
                  </Swiper>
                  <div className="testimonials-slider__shadow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
