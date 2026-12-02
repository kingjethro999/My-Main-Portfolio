"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StackCardsProps {
  className?: string;
  offset?: React.ReactNode;
  pin?: boolean;
  scrub?: boolean | number;
  durationMul?: number;
  children?: React.ReactNode;
  stackName?: string;
}

export default function StackCards({
  className,
  offset,
  pin = true,
  scrub = true,
  durationMul = 0.5,
  children,
  stackName = "services-stack",
}: StackCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const offsetEl = offsetRef.current;
    const items = itemsRef.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (!container || items.length === 0) return;

    let tl: gsap.core.Timeline | null = null;
    let st: ScrollTrigger | null = null;

    const ctx = gsap.context(() => {
      ScrollTrigger.saveStyles(items);
      gsap.set(items, { clearProps: "transform" });
      const first = items[0];
      const itemHeight =
        first.getBoundingClientRect().height || first.offsetHeight;

      tl = gsap.timeline({ defaults: { ease: "none" } });
      items.forEach((item, index) => {
        if (index > 0) {
          gsap.set(item, { y: index * itemHeight, willChange: "transform" });
          tl!.to(item, { y: 0, duration: index * durationMul }, 0);
        }
      });

      st = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        pin,
        pinSpacing: true,
        anticipatePin: 1,
        end: () => {
          const extra = offsetEl?.offsetHeight ?? 0;
          return `+=${items.length * itemHeight + extra}`;
        },
        scrub,
        animation: tl,
        invalidateOnRefresh: true,
      });
    }, container);

    return () => {
      st?.kill();
      tl?.kill();
      ctx.revert();
    };
  }, [pin, scrub, durationMul, children]);

  useEffect(() => {
    const onLoad = () => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }
    return () => window.removeEventListener("load", onLoad);
  }, []);

  const wrappedChildren = React.Children.map(children, (child, index) => {
    const content = React.isValidElement(child) ? child : <>{child}</>;
    return (
      <div
        ref={(el) => {
          if (el) itemsRef.current[index] = el;
        }}
        className="stack-item"
        style={{ willChange: "transform" }}
      >
        {content}
      </div>
    );
  });

  return (
    <div ref={containerRef} className={className}>
      <div className="stack-offset" ref={offsetRef}>
        {offset}
      </div>
      <div className={stackName}>{wrappedChildren}</div>
    </div>
  );
}
