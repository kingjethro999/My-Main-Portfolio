"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimateRotationProps {
  as?: React.ElementType;
  className?: string;
  children?: React.ReactNode;
  value: number;
  [key: string]: unknown;
}

export default function AnimateRotation({
  as: Component = "div",
  className,
  children,
  value,
  ...rest
}: AnimateRotationProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const tween = el
      ? gsap.fromTo(
          el,
          { rotate: 0 },
          {
            rotate: value,
            ease: "sine",
            scrollTrigger: {
              trigger: el,
              scrub: true,
              toggleActions: "play none none reverse",
            },
          },
        )
      : undefined;

    return () => {
      tween?.kill();
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === el)
        .forEach((t) => t.kill());
    };
  }, [value]);

  const Tag = Component as React.ElementType;
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
