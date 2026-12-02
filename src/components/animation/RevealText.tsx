"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  className?: string;
  children?: React.ReactNode;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  stagger?: number;
  opacityFrom?: number;
}

export default function RevealText({
  as,
  className,
  children,
  start = "top 80%",
  end = "top 20%",
  scrub = true,
  stagger = 0.1,
  opacityFrom = 0.2,
  ...rest
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const splitRef = useRef<SplitType | null>(null);

  useEffect(() => {
    const el = ref.current;
    const timer = setTimeout(() => {
      if (!el) return;
      splitRef.current?.revert();
      const split = new SplitType(el, { types: "words,chars" });
      splitRef.current = split;
      tweenRef.current = gsap.from(split.chars ?? [], {
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub,
          toggleActions: "play none none reverse",
        },
        opacity: opacityFrom,
        duration: 1.2,
        stagger,
        ease: "power2.out",
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      tweenRef.current?.kill();
      if (splitRef.current) {
        splitRef.current.revert();
        splitRef.current = null;
      }
      ScrollTrigger.getAll()
        .filter((t) => t.vars.trigger === el)
        .forEach((t) => t.kill());
    };
  }, [start, end, scrub, stagger, opacityFrom]);

  const Tag = (as || "span") as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={["reveal-type", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </Tag>
  );
}
