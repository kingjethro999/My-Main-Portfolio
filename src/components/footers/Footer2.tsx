import React from "react";
import AnimatedButton from "@/components/animation/AnimatedButton";
import SubscribeForm from "@/components/footers/SubscribeForm";
import { PROFILE, SOCIALS } from "@/data/portfolio";

export default function Footer2() {
  return (
    <footer id="mxd-footer" className="mxd-footer">
      <div className="mxd-footer__text-wrap">
        <div className="fullwidth-text__tl-trigger" />
        <div className="mxd-footer__fullwidth-text anim-top-to-bottom">
          <svg
            className="mxd-footer__svg-v2"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 460 72"
            aria-label="King Jethro"
          >
            <text
              x="230"
              y="58"
              textAnchor="middle"
              fontFamily="'Funnel Display', sans-serif"
              fontWeight="700"
              fontSize="64"
              letterSpacing="-1.5"
              fill="currentColor"
            >
              king jethro
            </text>
          </svg>
        </div>
      </div>
      <div className="mxd-footer__footer-blocks">
        <div className="footer-blocks__column animate-card-3">
          <div className="footer-blocks__card fullheight-card">
            <div className="footer-blocks__nav">
              <ul className="footer-nav">
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href="/"
                    text="Home"
                    className="footer-nav__link btn-anim"
                  />
                </li>
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href="/home-main"
                    text="Featured"
                    className="footer-nav__link btn-anim"
                  />
                </li>
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href="/works"
                    text="Works"
                    className="footer-nav__link btn-anim"
                  />
                  <p className="footer-nav__counter">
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
                    <span>25+</span>
                  </p>
                </li>
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href="/about"
                    text="About"
                    className="footer-nav__link btn-anim"
                  />
                </li>
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    text="Resume"
                    className="footer-nav__link btn-anim"
                  />
                </li>
                <li className="footer-nav__item anim-uni-in-up">
                  <AnimatedButton
                    href="/contact"
                    text="Contact"
                    className="footer-nav__link btn-anim"
                  />
                </li>
              </ul>
            </div>
            <div className="footer-blocks__links anim-uni-in-up">
              <AnimatedButton
                text="Download Resume (PDF)"
                as="a"
                className="btn btn-line-xsmall btn-muted slide-right anim-no-delay"
                href={PROFILE.resumeUrl}
                target="_blank"
              >
                <i className="ph ph-arrow-right" />
              </AnimatedButton>
              <AnimatedButton
                text="GitHub Profile"
                as="a"
                className="btn btn-line-xsmall btn-muted slide-right anim-no-delay"
                href="https://github.com/kingjethro999"
                target="_blank"
              >
                <i className="ph ph-arrow-right" />
              </AnimatedButton>
            </div>
          </div>
        </div>
        <div className="footer-blocks__column animate-card-3">
          <div className="footer-blocks__card">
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
              <a href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}>
                {PROFILE.email}
              </a>
            </p>
          </div>
          <div className="footer-blocks__card">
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
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            </p>
          </div>
          <div className="footer-blocks__card fill-card notify">
            <div className="footer-blocks__title anim-uni-in-up">
              <p className="footer-blocks__title-m">Stay in the loop:</p>
            </div>
            <div className="form-container anim-uni-in-up">
              <SubscribeForm />
            </div>
          </div>
        </div>
        <div className="footer-blocks__column animate-card-3">
          <div className="footer-blocks__card fullheight-card">
            <div className="footer-blocks__block">
              <div className="footer-blocks__title anim-uni-in-up">
                <p className="footer-blocks__title-l">Ecosystem</p>
              </div>
              <div className="footer-blocks__socials">
                <ul className="footer-socials">
                  {SOCIALS.map((social) => (
                    <li
                      key={social.name}
                      className="footer-socials__item anim-uni-in-up"
                    >
                      <a
                        href={social.href}
                        className="footer-socials__link"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="footer-blocks__links anim-uni-in-up">
              <p className="t-xsmall t-muted">
                <a
                  className="no-effect"
                  href="https://github.com/kingjethro999"
                  target="_blank"
                  rel="noreferrer"
                >
                  King Jethro
                </a>
                <i className="ph-bold ph-copyright" />
                2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
