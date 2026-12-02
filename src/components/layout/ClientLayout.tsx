"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { ReactLenis, useLenis } from "lenis/react";
import menuData from "@/data/menu.json";
import AnimatedButton from "@/components/animation/AnimatedButton";

gsap.registerPlugin(Flip, ScrollTrigger);

type LenisInstance = NonNullable<ReturnType<typeof useLenis>>;

let sharedLenis: LenisInstance | null = null;
const MENU_CLOSE_EVENT = "kj:close-menu";
const HASH_SCROLL_OFFSET = -32;

interface SubmenuItem {
  label: string;
  href: string;
  active?: boolean;
}

interface MenuItem {
  title: string;
  href?: string;
  submenu?: SubmenuItem[];
}

function MobileMenu() {
  const pathname = usePathname();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(-1);

  const submenuRefs = useRef<Array<HTMLUListElement | null>>([]);
  const hamburgerRef = useRef<HTMLAnchorElement>(null);
  const menuContainRef = useRef<HTMLDivElement>(null);
  const hamburgerBaseRef = useRef<HTMLDivElement>(null);
  const menuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [submenuHeights, setSubmenuHeights] = useState<number[]>([]);

  const clearMenuTimer = () => {
    if (menuTimerRef.current) {
      clearTimeout(menuTimerRef.current);
      menuTimerRef.current = null;
    }
  };

  const closeMenu = (immediate = false) => {
    clearMenuTimer();
    setOpenSubmenu(-1);
    setIsMenuActive(false);
    if (immediate) {
      setIsNavOpen(false);
    } else {
      menuTimerRef.current = setTimeout(() => {
        setIsNavOpen(false);
      }, 300);
    }
  };

  const toggleMenu = () => {
    clearMenuTimer();
    if (isMenuActive || isNavOpen) {
      closeMenu(false);
    } else {
      setIsNavOpen(true);
      menuTimerRef.current = setTimeout(() => {
        setIsMenuActive(true);
      }, 260);
    }
  };

  useEffect(() => {
    setSubmenuHeights(
      submenuRefs.current.map((el) => (el ? el.scrollHeight : 0)),
    );
    return () => clearMenuTimer();
  }, []);

  useEffect(() => {
    if (isMenuActive || isNavOpen) {
      closeMenu(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const handleForceClose = () => {
      closeMenu(true);
    };
    window.addEventListener(MENU_CLOSE_EVENT, handleForceClose);
    return () => window.removeEventListener(MENU_CLOSE_EVENT, handleForceClose);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isMenuActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMenuActive]);

  useLayoutEffect(() => {
    const base = hamburgerBaseRef.current;
    if (!base || !hamburgerRef.current || !menuContainRef.current) return;
    const state = Flip.getState(base);
    if (isNavOpen) {
      menuContainRef.current.appendChild(base);
    } else {
      hamburgerRef.current.appendChild(base);
    }
    Flip.from(state, {
      duration: 0.45,
      ease: "power4.inOut",
    });
  }, [isNavOpen]);

  const items = menuData as MenuItem[];

  return (
    <nav
      className={`mxd-nav__wrap ${isMenuActive ? "active_menu" : ""}`}
      data-lenis-prevent=""
    >
      <div className="mxd-nav__contain loading__fade">
        <a
          href="#"
          role="button"
          aria-expanded={isMenuActive}
          aria-label={
            isNavOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={(e) => {
            e.preventDefault();
            toggleMenu();
          }}
          className={`mxd-nav__hamburger ${isNavOpen ? "nav-open" : ""}`}
          ref={hamburgerRef}
        >
          <div className="hamburger__base" ref={hamburgerBaseRef} />
          <div className="hamburger__line" />
          <div className="hamburger__line" />
        </a>
      </div>

      <div className={`mxd-menu__wrapper ${isMenuActive ? "active_menu" : ""}`}>
        <div
          className="mxd-menu__base"
          onClick={() => closeMenu(false)}
          aria-hidden="true"
        />
        <div className="mxd-menu__contain" ref={menuContainRef}>
          <div className="mxd-menu__inner">
            <div className="mxd-menu__left">
              <p
                className="mxd-menu__caption fade-in-elm"
                style={{ transitionDelay: "0.4s" }}
              >
                Systems engineering,
                <br />
                open-weight AI &amp; offensive security
              </p>
              <div className="main-menu">
                <nav className="main-menu__content">
                  <ul id="main-menu" className="main-menu__accordion">
                    {items.map((item, idx) => (
                      <li
                        key={idx}
                        className="main-menu__item fade-in-up-elm"
                        style={{ transitionDelay: `${0.1 * idx}s` }}
                      >
                        {item.submenu ? (
                          <>
                            <div
                              className="main-menu__toggle"
                              onClick={() =>
                                setOpenSubmenu((prev) =>
                                  prev === idx ? -1 : idx,
                                )
                              }
                            >
                              <AnimatedButton
                                text={item.title}
                                as="span"
                                className="main-menu__link btn btn-anim"
                              />
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 20 20"
                              >
                                <path d="M19.6,9.6h-3.9c-.4,0-1.8-.2-1.8-.2-.6,0-1.1-.2-1.6-.6-.5-.3-.9-.8-1.2-1.2-.3-.4-.4-.9-.5-1.4,0,0,0-1.1-.2-1.5V.4c0-.2-.2-.4-.4-.4s-.4.2-.4.4v4.4c0,.4-.2,1.5-.2,1.5,0,.5-.2,1-.5,1.4-.3.5-.7.9-1.2,1.2s-1,.5-1.6.6c0,0-1.2,0-1.7.2H.4c-.2,0-.4.2-.4.4s.2.4.4.4h4.1c.4,0,1.7.2,1.7.2.6,0,1.1.2,1.6.6.4.3.8.7,1.1,1.1.3.5.5,1,.6,1.6,0,0,0,1.3.2,1.7v4.1c0,.2.2.4.4.4s.4-.2.4-.4v-4.1c0-.4.2-1.7.2-1.7,0-.6.2-1.1.6-1.6.3-.4.7-.8,1.1-1.1.5-.3,1-.5,1.6-.6,0,0,1.3,0,1.8-.2h3.9c.2,0,.4-.2.4-.4s-.2-.4-.4-.4Z" />
                              </svg>
                            </div>
                            <ul
                              className="submenu"
                              style={{
                                height:
                                  openSubmenu === idx
                                    ? `calc(${submenuHeights[idx] ?? 0}px + 2rem)`
                                    : 0,
                                paddingTop: openSubmenu === idx ? "2rem" : 0,
                                transition: "all 0.3s ease",
                              }}
                              ref={(el) => {
                                submenuRefs.current[idx] = el;
                              }}
                            >
                              {item.submenu.map((sub, subIdx) => (
                                <li
                                  key={subIdx}
                                  className={`submenu__item ${
                                    sub.href === pathname ? "active" : ""
                                  }`}
                                >
                                  <Link
                                    href={sub.href}
                                    onClick={() => closeMenu(true)}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : item.href ? (
                          <AnimatedButton
                            text={item.title}
                            className="main-menu__link btn btn-anim"
                            href={item.href}
                            onClick={() => closeMenu(true)}
                          />
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            <div className="mxd-menu__right">
              <div className="menu-promo">
                <div className="menu-promo__content">
                  <p
                    className="menu-promo__caption fade-in-elm"
                    style={{ transitionDelay: "0.4s" }}
                  >
                    King Jethro
                    <br />
                    Software engineering, open-weight models, and bug bounty
                    research across Abuja and remote teams.
                  </p>
                  <div
                    className="menu-promo__video fade-in-up-elm"
                    style={{ transitionDelay: "0.3s" }}
                  >
                    <img
                      className="radius-m"
                      src="/img/hero/05_hero-img.webp"
                      alt="Milled aluminum compute hardware composition"
                      style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mxd-menu__data fade-in-up-elm"
              style={{ transitionDelay: "0.4s" }}
            >
              <p className="t-xsmall">
                Engineered by{" "}
                <a
                  className="no-effect"
                  href="https://github.com/kingjethro999"
                  target="_blank"
                  rel="noreferrer"
                >
                  King Jethro
                </a>
              </p>
              <p className="t-xsmall">
                <i className="ph ph-copyright" />
                2026
              </p>
            </div>
          </div>
          <div className="hamburger__parking-slot" />
        </div>
      </div>
    </nav>
  );
}

function ThemeSwitcherButton() {
  const [mounted, setMounted] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = localStorage.getItem("color-scheme");
    if (saved === "dark" || saved === "light") {
      setColorScheme(saved);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (document.documentElement.getAttribute("color-scheme") !== colorScheme) {
      document.documentElement.setAttribute("color-scheme", colorScheme);
    }
    if (localStorage.getItem("color-scheme") !== colorScheme) {
      localStorage.setItem("color-scheme", colorScheme);
    }
  }, [colorScheme, mounted]);

  return (
    <>
      {mounted ? (
        <button
          id="color-switcher"
          className="mxd-color-switcher"
          type="button"
          role="switch"
          aria-label="light/dark mode"
          aria-checked={colorScheme === "dark"}
          onClick={() =>
            setColorScheme((prev) => (prev === "light" ? "dark" : "light"))
          }
        >
          <i
            className={
              colorScheme === "dark"
                ? "ph-bold ph-sun-horizon"
                : "ph-bold ph-moon-stars "
            }
          />
        </button>
      ) : (
        ""
      )}{" "}
    </>
  );
}

function Header1() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsHidden(window.pageYOffset > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="header" className={`mxd-header ${isHidden ? "is-hidden" : ""}`}>
      <div className="mxd-header__logo loading__fade">
        <Link href="/" className="mxd-logo">
          <svg
            className="mxd-logo__image"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 56 56"
            role="img"
            aria-label="King Jethro Logo"
          >
            <style
              type="text/css"
              dangerouslySetInnerHTML={{
                __html: `
              .mxd-logo__bg {
                fill: var(--base-opp);
              }
              .mxd-logo__mark {
                fill: var(--base);
              }
            `,
              }}
            />
            <path
              className="mxd-logo__bg"
              d="M56,28c0,11.1-2.9,28-28,28S0,39.1,0,28S2.9,0,28,0S56,16.9,56,28z"
            />
            <g transform="translate(12, 12) scale(1.333)">
              <path
                className="mxd-logo__mark"
                d="M11.943.1825c1.8723 0 3.6538.429 5.2524 1.1964.2507.1131.503.2485.7529.384l-1.0961.971-1.6433-1.6933-2.8315 2.483L10.71 1.74 5.5032 6.368l3.3336 3.6347-1.3014 1.1285 3.2889 3.6346-1.3015 1.128 4.7045 5.1698 2.7844-2.5285 2.4217 2.7097c-.48.3613-1.0052.7232-1.5754 1.0387a12.0418 12.0418 0 0 1-5.892 1.534C5.3657 23.8175 0 18.5135 0 11.9899-.0231 5.5104 5.3435.1825 11.943.1825zM9.7502 11.267l2.8546-2.5285 2.5582 2.8218-2.8552 2.5283zm2.033 4.8764l2.8314-2.551 2.5807 2.8216-2.8548 2.5286zM7.719 6.4587l2.8537-2.5285 2.5577 2.8217-2.8548 2.5285zm5.2284-1.355l2.124-1.8961L16.99 5.307l-2.124 1.9186zm3.7912 8.6914l2.1232-1.8963 1.9186 2.1215-2.124 1.8975zm1.8723 4.267l2.124-1.8966 1.9171 2.0995-2.1232 1.9183zm.868-9.7527l1.4156-1.2643 1.2784 1.4002-1.4155 1.2638zM17.652 4.133l1.4158-1.2864 1.2793 1.422-1.4168 1.2641zm3.6308 8.3531l1.4156-1.2642L24 12.6216l-1.4381 1.2639zm-6.3711-3.138l2.124-1.8963 1.9178 2.099-2.1231 1.8967Z"
              />
            </g>
          </svg>
          <span className="mxd-logo__text">
            king
            <br />
            jethro
          </span>
        </Link>
      </div>
      <div className="mxd-header__controls loading__fade">
        <ThemeSwitcherButton />
        <AnimatedButton
          text="Say Hello"
          className="btn btn-anim btn-default btn-mobile-icon btn-outline slide-right"
          href="/contact"
        >
          <i className="ph-bold ph-arrow-up-right" />
        </AnimatedButton>
      </div>
    </header>
  );
}

const ANIM_CLASSES = [
  "anim-uni-in-up",
  "anim-uni-scale-in",
  "anim-uni-scale-in-right",
  "anim-uni-scale-in-left",
  "anim-top-to-bottom",
  "anim-zoom-in-container",
  "anim-zoom-out-container",
  "animate-card-2",
  "animate-card-3",
  "animate-card-4",
  "animate-card-5",
];

function InitScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => {
      const rootStyles = getComputedStyle(document.documentElement);

      document.querySelectorAll(".anim-uni-in-up").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, ease: "sine" },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      document.querySelectorAll(".anim-uni-scale-in").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, scale: 1.2, ease: "sine" },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      document.querySelectorAll(".anim-uni-scale-in-right").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, x: -70, scale: 1.2, ease: "sine" },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      document.querySelectorAll(".anim-uni-scale-in-left").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, x: 70, scale: 1.2, ease: "sine" },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      document.querySelectorAll(".anim-top-to-bottom").forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".fullwidth-text__tl-trigger",
              start: "top 99%",
              end: "top 24%",
              scrub: true,
            },
          })
          .fromTo(
            el,
            { transform: "translate3d(0, -100%, 0)" },
            { transform: "translate3d(0, 0, 0)" },
          );
      });

      document.querySelectorAll(".anim-zoom-in-container").forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "top 14%",
              scrub: true,
            },
          })
          .fromTo(
            el,
            { borderRadius: "200px", transform: "scale3d(0.94, 1, 1)" },
            {
              borderRadius: rootStyles.getPropertyValue("--_radius-l"),
              transform: "scale3d(1, 1, 1)",
            },
          );
      });

      document.querySelectorAll(".anim-zoom-out-container").forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "top 14%",
              scrub: true,
            },
          })
          .fromTo(
            el,
            { borderRadius: "200px", transform: "scale3d(1.14, 1, 1)" },
            {
              borderRadius: rootStyles.getPropertyValue("--_radius-l"),
              transform: "scale3d(1, 1, 1)",
            },
          );
      });

      const batchAnimate = (
        selector: string,
        opts: { batchMax: number; gridCols: number; delay?: number },
      ) => {
        if (!document.querySelector(selector)) return;
        gsap.set(selector, { y: 50, opacity: 0 });
        ScrollTrigger.batch(selector, {
          interval: 0.1,
          batchMax: opts.batchMax,
          start: "top 92%",
          end: "bottom 15%",
          ...(opts.delay ? { delay: opts.delay } : {}),
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              ease: "sine",
              stagger: { each: 0.06, grid: [1, opts.gridCols] },
              overwrite: true,
            }),
          onLeave: (batch) =>
            gsap.set(batch, { opacity: 1, y: 0, overwrite: true }),
          onEnterBack: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              stagger: 0.06,
              overwrite: true,
            }),
          onLeaveBack: (batch) =>
            gsap.set(batch, { opacity: 0, y: 50, overwrite: true }),
        });
      };

      batchAnimate(".animate-card-2", { batchMax: 2, gridCols: 2 });
      batchAnimate(".animate-card-3", { batchMax: 3, gridCols: 3 });
      batchAnimate(".animate-card-4", { batchMax: 4, gridCols: 4 });
      batchAnimate(".animate-card-5", { batchMax: 5, gridCols: 5 });

      const loadingWrap = document.querySelector(".loading-wrap");
      if (loadingWrap) {
        const items = loadingWrap.querySelectorAll(".loading__item");
        const fades = document.querySelectorAll(".loading__fade");
        gsap.fromTo(
          items,
          { opacity: 0.9, y: 18 },
          {
            duration: 0.45,
            ease: "power3.out",
            y: 0,
            opacity: 1,
            delay: 0.04,
            stagger: 0.04,
            clearProps: "transform",
          },
        );
        gsap.to(fades, {
          duration: 0.35,
          ease: "power2.out",
          opacity: 1,
          delay: 0.02,
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll()
        .filter((trigger) => {
          const el = trigger.vars.trigger;
          if (
            !el ||
            typeof el === "string" ||
            Array.isArray(el) ||
            !("classList" in el)
          ) {
            return false;
          }
          return ANIM_CLASSES.some((cls) =>
            (el as Element).classList.contains(cls),
          );
        })
        .forEach((trigger) => trigger.kill());
      ScrollTrigger.clearScrollMemory();
    };
  }, [pathname]);

  return null;
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#"
      id="to-top"
      className="btn btn-to-top slide-up"
      onClick={(e) => {
        e.preventDefault();
        if (sharedLenis) {
          sharedLenis.scrollTo(0, { immediate: false, duration: 1.5 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? "inherit" : "hidden",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <i className="ph ph-arrow-up" />
    </a>
  );
}

function LenisProxy({ isIOS }: { isIOS: boolean }) {
  const lenis = useLenis();
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    if (isIOS || !lenis) return;

    sharedLenis = lenis;
    let pinType: "transform" | "fixed" = "fixed";
    try {
      pinType = document.body.style.transform ? "transform" : "fixed";
    } catch {
      pinType = "fixed";
    }

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value?: number) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      scrollLeft: () => 0,
      getBoundingClientRect: () => ({
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }),
      pinType,
    });

    document.body.style.overflow = "auto";
    lenis.on("scroll", ScrollTrigger.update);

    const refresh = () => {
      try {
        if (window.self === window.top && document.readyState === "complete") {
          ScrollTrigger.refresh();
        }
      } catch (err) {
        if ((err as Error)?.name !== "SecurityError") throw err;
      }
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refresh, 150);
    };

    const initTimer = setTimeout(refresh, 200);
    window.addEventListener("resize", onResize);

    cleanupRef.current = () => {
      clearTimeout(initTimer);
      clearTimeout(resizeTimer);
      if (sharedLenis === lenis) {
        sharedLenis = null;
      }
      lenis.off("scroll", ScrollTrigger.update);
      window.removeEventListener("resize", onResize);
      ScrollTrigger.scrollerProxy(document.body, {});
      document.body.style.overflow = "";
    };

    return () => {
      cleanupRef.current?.();
    };
  }, [lenis, isIOS]);

  return null;
}

function LenisSmoothScroll() {
  const [isIOS, setIsIOS] = useState<boolean>(true);

  useEffect(() => {
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent));
  }, []);

  if (isIOS) return null;

  return (
    <ReactLenis root>
      <LenisProxy isIOS={isIOS} />
    </ReactLenis>
  );
}

function animateWindowScroll(targetY: number, durationMs: number): () => void {
  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 1 || durationMs <= 0) {
    window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
    return () => {};
  }

  let rafId = 0;
  let cancelled = false;
  const startTime = performance.now();

  const cancel = () => {
    cancelled = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };

  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    if (cancelled) return;
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const nextY = startY + distance * easeInOutCubic(progress);
    window.scrollTo({ top: nextY, behavior: "instant" as ScrollBehavior });
    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    }
  };

  rafId = requestAnimationFrame(step);
  return cancel;
}

function findHashTarget(hashId: string): HTMLElement | null {
  const byId = document.getElementById(hashId);
  if (byId) return byId;
  try {
    return document.querySelector(`[name="${CSS.escape(hashId)}"]`);
  } catch {
    return null;
  }
}

function ScrollReset() {
  const pathname = usePathname();
  const router = useRouter();
  const prevPath = useRef(pathname);
  const initialHashHandled = useRef(false);
  const pendingHashRef = useRef<{
    pathname: string;
    hashId: string;
    fullUrl: string;
  } | null>(null);
  const cleanupAnimRef = useRef<(() => void) | null>(null);

  const scheduleHashScroll = (hashId: string, delayMs = 140) => {
    if (cleanupAnimRef.current) {
      cleanupAnimRef.current();
      cleanupAnimRef.current = null;
    }

    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    let rafId = 0;
    let cancelWindowAnim: (() => void) | null = null;

    const tryScroll = (attempt: number) => {
      if (cancelled) return;
      const target = findHashTarget(hashId);
      if (!target) {
        if (attempt < 20) {
          retryTimer = setTimeout(() => tryScroll(attempt + 1), 60);
        }
        return;
      }

      try {
        ScrollTrigger.refresh();
      } catch {
        // ignore refresh errors on unmount
      }

      rafId = requestAnimationFrame(() => {
        if (cancelled) return;
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const targetTop = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY + HASH_SCROLL_OFFSET,
        );

        if (reducedMotion) {
          if (sharedLenis) {
            sharedLenis.scrollTo(targetTop, { immediate: true });
          }
          window.scrollTo({
            top: targetTop,
            behavior: "instant" as ScrollBehavior,
          });
          return;
        }

        if (sharedLenis) {
          sharedLenis.resize();
          sharedLenis.scrollTo(target, {
            offset: HASH_SCROLL_OFFSET,
            duration: 1.15,
            easing: (t: number) =>
              t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
          });
        } else {
          cancelWindowAnim = animateWindowScroll(targetTop, 850);
        }
      });
    };

    startTimer = setTimeout(() => tryScroll(0), delayMs);

    cleanupAnimRef.current = () => {
      cancelled = true;
      if (startTimer) clearTimeout(startTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (rafId) cancelAnimationFrame(rafId);
      cancelWindowAnim?.();
    };
  };

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const targetNode = e.target as HTMLElement | null;
      const anchor = targetNode?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref === "#" ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:") ||
        !rawHref.includes("#")
      ) {
        return;
      }

      let parsed: URL;
      try {
        parsed = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        parsed.origin !== window.location.origin ||
        parsed.pathname.endsWith(".pdf") ||
        parsed.hash.length <= 1
      ) {
        return;
      }

      const hashId = decodeURIComponent(parsed.hash.slice(1));
      if (!hashId) return;

      e.preventDefault();
      window.dispatchEvent(new CustomEvent(MENU_CLOSE_EVENT));

      const fullUrl = `${parsed.pathname}${parsed.search}${parsed.hash}`;

      if (parsed.pathname === pathname) {
        window.history.pushState(null, "", fullUrl);
        scheduleHashScroll(hashId, 20);
        return;
      }

      pendingHashRef.current = {
        pathname: parsed.pathname,
        hashId,
        fullUrl,
      };
      router.push(`${parsed.pathname}${parsed.search}`, { scroll: false });
    };

    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.length > 1) {
        scheduleHashScroll(decodeURIComponent(hash.slice(1)), 40);
      }
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("hashchange", onHashChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, router]);

  useEffect(() => {
    if (!initialHashHandled.current) {
      initialHashHandled.current = true;
      const initialHash = window.location.hash;
      if (initialHash.length > 1) {
        if (sharedLenis) {
          sharedLenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        scheduleHashScroll(decodeURIComponent(initialHash.slice(1)), 180);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;

      if (sharedLenis) {
        sharedLenis.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

      const pending = pendingHashRef.current;
      if (pending && pending.pathname === pathname) {
        pendingHashRef.current = null;
        window.history.replaceState(null, "", pending.fullUrl);
        scheduleHashScroll(pending.hashId, 160);
        return;
      }

      const currentHash = window.location.hash;
      if (currentHash.length > 1) {
        scheduleHashScroll(decodeURIComponent(currentHash.slice(1)), 160);
        return;
      }

      requestAnimationFrame(() => {
        try {
          ScrollTrigger.refresh();
        } catch {
          // ignore refresh errors on unmount
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    return () => {
      cleanupAnimRef.current?.();
    };
  }, []);

  return null;
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MobileMenu />
      <Header1 />
      {children}
      <InitScroll />
      <ScrollTop />
      <LenisSmoothScroll />
      <ScrollReset />
    </>
  );
}
