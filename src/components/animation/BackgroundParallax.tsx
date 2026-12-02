"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Ukiyo from "ukiyojs";

interface BackgroundParallaxProps {
  as?: React.ElementType;
  className?: string;
  scale?: number;
  speed?: number;
  willChange?: boolean;
  wrapperClass?: string;
  children?: React.ReactNode;
}

export default function BackgroundParallax({
  as,
  className,
  scale = 1.2,
  speed = 1.5,
  willChange = true,
  wrapperClass,
  children,
}: BackgroundParallaxProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const instance = new Ukiyo(el, {
      scale,
      speed,
      willChange,
      wrapperClass,
      externalRAF: true,
    });

    const tick = () => instance.animate();
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
    };
  }, [scale, speed, willChange, wrapperClass]);

  const Tag = (as ?? "div") as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
