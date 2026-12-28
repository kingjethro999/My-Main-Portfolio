"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedButton from "@/components/animation/AnimatedButton";
import { TECH_STACK, TechStackItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface TechStackGridProps {
  items?: TechStackItem[];
}

const MOBILE_MAX_WIDTH = 767;
const MOBILE_VISIBLE_COUNT = 4;
const DESKTOP_VISIBLE_ROWS = 4;

/**
 * Displays the official tech stack icon grid clamped to 4 items on mobile or
 * 4 grid rows on tablet/desktop with a shaded peek into the next row and a
 * View more / Show less toggle.
 */
export default function TechStackGrid({
  items = TECH_STACK,
}: TechStackGridProps) {
  const gridId = useId();
  const collapseRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(true);
  const [heights, setHeights] = useState<{
    collapsed: number | null;
    full: number | null;
  }>({ collapsed: null, full: null });

  const measureGrid = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );
    const full = grid.scrollHeight;

    if (cards.length === 0) {
      setHasOverflow(false);
      setHeights({ collapsed: null, full });
      return;
    }

    const isMobile = window.innerWidth <= MOBILE_MAX_WIDTH;
    let collapsed: number | null = null;

    if (isMobile) {
      if (cards.length <= MOBILE_VISIBLE_COUNT) {
        setHasOverflow(false);
        setHeights({ collapsed: null, full });
        return;
      }
      const fourthCard = cards[MOBILE_VISIBLE_COUNT - 1];
      const peekCard = cards.find(
        (card) => card.offsetTop > fourthCard.offsetTop + 4,
      );
      if (peekCard) {
        const peekAmount = Math.min(
          42,
          Math.round(peekCard.offsetHeight * 0.52),
        );
        collapsed = peekCard.offsetTop + peekAmount;
      }
    } else {
      const rowTops: number[] = [];
      for (const card of cards) {
        const top = card.offsetTop;
        if (
          rowTops.length === 0 ||
          Math.abs(top - rowTops[rowTops.length - 1]) > 4
        ) {
          rowTops.push(top);
        }
      }

      if (rowTops.length <= DESKTOP_VISIBLE_ROWS) {
        setHasOverflow(false);
        setHeights({ collapsed: null, full });
        return;
      }

      const fifthRowTop = rowTops[DESKTOP_VISIBLE_ROWS];
      const fifthRowCard = cards.find(
        (card) => Math.abs(card.offsetTop - fifthRowTop) <= 4,
      );
      if (fifthRowCard) {
        const peekAmount = Math.min(
          46,
          Math.round(fifthRowCard.offsetHeight * 0.56),
        );
        collapsed = fifthRowCard.offsetTop + peekAmount;
      }
    }

    if (collapsed !== null && collapsed < full - 8) {
      setHasOverflow(true);
      setHeights({ collapsed, full });
    } else {
      setHasOverflow(false);
      setHeights({ collapsed: null, full });
    }
  }, []);

  useLayoutEffect(() => {
    measureGrid();
  }, [measureGrid, items.length]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ro = new ResizeObserver(() => {
      measureGrid();
    });
    ro.observe(grid);
    window.addEventListener("resize", measureGrid);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureGrid);
    };
  }, [measureGrid]);

  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        // ignore if ScrollTrigger is unmounted
      }
    }, 460);
    return () => clearTimeout(refreshTimer);
  }, [expanded]);

  const handleToggle = () => {
    setExpanded((prev) => !prev);
  };

  const isMeasured = heights.collapsed !== null;
  const collapseClass = [
    "kj-stack-collapse",
    expanded || !hasOverflow ? "is-expanded" : "is-collapsed",
    isMeasured ? "is-measured" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const collapseStyle: React.CSSProperties | undefined = isMeasured
    ? {
        maxHeight:
          expanded || !hasOverflow
            ? `${heights.full ?? 4000}px`
            : `${heights.collapsed}px`,
      }
    : undefined;

  return (
    <div className="kj-stack-showcase">
      <div
        id={gridId}
        ref={collapseRef}
        className={collapseClass}
        style={collapseStyle}
      >
        <div ref={gridRef} className="mxd-tech-stack-cards grid-cards">
          {items.map((tech) => (
            <div key={tech.name} className="mxd-tech-stack-cards__item">
              <div className="mxd-tech-stack-cards__inner">
                <Image
                  alt={tech.name}
                  src={tech.icon}
                  width={38}
                  height={38}
                  className={
                    tech.invertOnDark
                      ? "kj-tech-icon kj-tech-icon--invert-dark"
                      : "kj-tech-icon"
                  }
                />
                <div>
                  <p className="t-large t-bright t-caption">{tech.name}</p>
                  <p className="t-small t-muted">{tech.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {!expanded && hasOverflow ? (
          <div className="kj-stack-shade" aria-hidden="true" />
        ) : null}
      </div>

      {hasOverflow ? (
        <div
          className={`kj-stack-controls ${expanded ? "is-expanded" : "is-collapsed"}`}
        >
          <AnimatedButton
            as="button"
            type="button"
            text={expanded ? "Show less" : "View more"}
            className="btn btn-anim btn-default btn-outline kj-stack-toggle"
            onClick={handleToggle}
            aria-expanded={expanded}
            aria-controls={gridId}
          >
            <i
              className={
                expanded ? "ph-bold ph-arrow-up" : "ph-bold ph-arrow-down"
              }
            />
          </AnimatedButton>
        </div>
      ) : null}
    </div>
  );
}
