"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface AnimatedButtonProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  className?: string;
  text: string;
  children?: React.ReactNode;
  position?: "previous" | "next";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function AnimatedButton({
  as,
  className = "",
  text,
  children,
  position = "next",
  href,
  target,
  rel,
  ...rest
}: AnimatedButtonProps) {
  const isInternalLink = Boolean(href && href.startsWith("/") && !target);
  const Component: React.ElementType = href
    ? isInternalLink
      ? Link
      : "a"
    : as || "div";

  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  const letters = useMemo(
    () =>
      [...text].map((char, index) => (
        <span key={index} className="btn-anim__letter">
          {char.trim() === "" ? "\u00a0" : char}
        </span>
      )),
    [text],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const externalRel = target === "_blank" ? (rel ?? "noreferrer") : rel;

  const linkProps: Record<string, unknown> = {
    className: `btn-anim ${className}`,
    "aria-label": text,
    ...(href && !isInternalLink
      ? { href, target, ...(externalRel ? { rel: externalRel } : {}) }
      : {}),
    ...(isInternalLink
      ? { href, ...(href?.includes("#") ? { scroll: false } : {}) }
      : {}),
    ...rest,
  };

  if (mounted) {
    const activeProps: Record<string, unknown> = {
      ...linkProps,
      className: `btn-anim ${className} ${isPlaying ? "play" : ""}`,
      onMouseEnter: () => setIsPlaying(true),
      onAnimationEnd: () => setIsPlaying(false),
      onMouseLeave: () => setIsPlaying(false),
    };

    return (
      <Component {...activeProps}>
        {position === "previous" ? <> {children}</> : null}
        <span className="btn-caption">
          <span className="btn-anim__block" style={{ display: "block" }}>
            {letters}
          </span>
          <span
            className="btn-anim__block"
            style={{ display: "block" }}
            aria-hidden="true"
          >
            {letters}
          </span>
        </span>
        {position === "next" ? <> {children}</> : null}
      </Component>
    );
  }

  return (
    <Component {...linkProps}>
      {position === "previous" ? <> {children}</> : null}
      <span className="btn-caption">
        <span className="btn-anim__block" style={{ display: "block" }}>
          {text}
        </span>
        <span
          className="btn-anim__block"
          style={{ display: "block" }}
          aria-hidden="true"
        >
          {text}
        </span>
      </span>
      {position === "next" ? <> {children}</> : null}
    </Component>
  );
}
