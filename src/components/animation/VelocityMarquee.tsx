"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VelocityMarqueeProps {
  className?: string;
  duration?: number;
  direction?: "left" | "right";
  minScale?: number;
  maxScale?: number;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
}

export default function VelocityMarquee({
  className,
  duration = 20,
  direction = "right",
  minScale = 1,
  maxScale = 6,
  pauseOnHover = false,
  children,
}: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const xTarget = useMemo(
    () => (direction === "left" ? "-=50%" : "+=50%"),
    [direction],
  );

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    let tl: gsap.core.Timeline | null = null;
    let timeScaleTween: gsap.core.Tween | null = null;
    let st: ScrollTrigger | null = null;

    const ctx = gsap.context(() => {
      const clamp = gsap.utils.clamp(minScale, maxScale);
      gsap.set(track, { clearProps: "x,xPercent", x: 0, xPercent: 0 });
      if (direction === "right") {
        gsap.set(track, { xPercent: -50 });
      }

      tl = gsap.timeline({ defaults: { overwrite: "auto" } }).add(
        gsap.to(track, {
          x: xTarget,
          duration,
          ease: "none",
          repeat: -1,
        }),
        0,
      );

      timeScaleTween = gsap.to(tl, {
        duration: 1.5,
        timeScale: 1,
        paused: true,
      });

      st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const velocityScale = clamp(Math.abs(self.getVelocity() / 200));
          tl?.timeScale(velocityScale);
          timeScaleTween?.invalidate().restart();
        },
      });

      if (pauseOnHover) {
        const onEnter = () => tl?.pause();
        const onLeave = () => tl?.play();
        container.addEventListener("mouseenter", onEnter);
        container.addEventListener("mouseleave", onLeave);
        ctx.add(() => {
          container.removeEventListener("mouseenter", onEnter);
          container.removeEventListener("mouseleave", onLeave);
        });
      }
    }, container);

    return () => {
      st?.kill();
      timeScaleTween?.kill();
      tl?.kill();
      ctx.revert();
    };
  }, [xTarget, direction, duration, minScale, maxScale, pauseOnHover]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ overflow: "hidden" }}
    >
      <div
        ref={trackRef}
        className="marquee-flex"
        style={{
          display: "inline-flex",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
