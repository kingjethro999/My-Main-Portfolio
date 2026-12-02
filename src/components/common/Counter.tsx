"use client";

import React, { useEffect, useRef, useState } from "react";

interface CounterProps {
  parentClass?: string;
  min?: number;
  max: number;
}

export default function Counter({ parentClass, min = 0, max }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(min);

  useEffect(() => {
    const target = ref.current;
    let timer: ReturnType<typeof setInterval> | undefined;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timer = setInterval(() => {
              setCount((prev) => {
                const next = prev + Math.ceil(max / 20);
                if (next >= max) {
                  clearInterval(timer);
                  return max;
                }
                return next;
              });
            }, 50);
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      },
    );

    if (target) observer.observe(target);

    return () => {
      if (timer) clearInterval(timer);
      if (target) observer.unobserve(target);
      observer.disconnect();
    };
  }, [max]);

  return (
    <span ref={ref} className={parentClass}>
      {count}
    </span>
  );
}
