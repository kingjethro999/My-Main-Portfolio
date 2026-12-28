"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type {
  PDFDocumentLoadingTask,
  PDFPageProxy,
  RenderTask,
} from "pdfjs-dist";

interface ResumeViewerProps {
  pdfUrl: string;
  fileName?: string;
}

const MIN_SCALE = 0.45;
const MAX_SCALE = 3.2;

function clampScale(value: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

function getTouchDistance(touches: TouchList): number {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

export default function ResumeViewer({
  pdfUrl,
  fileName = "King-Jethro-Jerry-CV.pdf",
}: ResumeViewerProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([]);
  const renderTasksRef = useRef<RenderTask[]>([]);
  const baseWidthRef = useRef<number>(595);
  const didSetInitialFitRef = useRef<boolean>(false);

  const [pages, setPages] = useState<PDFPageProxy[]>([]);
  const [scale, setScale] = useState<number>(1);
  const [pinchPreview, setPinchPreview] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Draggable floating download control state (offset from bottom-right anchor)
  const floatBtnRef = useRef<HTMLDivElement | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragSessionRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startOffsetX: number;
    startOffsetY: number;
    moved: boolean;
  } | null>(null);

  const computeFitWidthScale = useCallback(() => {
    const stage = stageRef.current;
    const stageWidth = stage ? stage.clientWidth : window.innerWidth;
    const horizontalPadding = stageWidth < 768 ? 24 : 72;
    const targetWidth = Math.max(260, stageWidth - horizontalPadding);
    return clampScale(targetWidth / (baseWidthRef.current || 595));
  }, []);

  // Load PDF document in client browser
  useEffect(() => {
    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;

    async function loadPdf() {
      setLoading(true);
      setErrorMsg(null);
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjs.getDocument({ url: pdfUrl });
        const loadedDoc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        const loadedPages: PDFPageProxy[] = [];
        for (
          let pageNumber = 1;
          pageNumber <= loadedDoc.numPages;
          pageNumber += 1
        ) {
          const page = await loadedDoc.getPage(pageNumber);
          loadedPages.push(page);
        }

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        if (loadedPages[0]) {
          baseWidthRef.current = loadedPages[0].getViewport({ scale: 1 }).width;
        }

        setPages(loadedPages);
        if (!didSetInitialFitRef.current) {
          didSetInitialFitRef.current = true;
          const fit = computeFitWidthScale();
          const initialScale =
            window.innerWidth >= 1024 ? Math.min(1.45, fit) : fit;
          setScale(initialScale);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : "Could not load resume document.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      for (const task of renderTasksRef.current) {
        try {
          task.cancel();
        } catch {
          // ignore cancelled render task
        }
      }
      renderTasksRef.current = [];
      if (loadingTask && !loadingTask.destroyed) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [pdfUrl, computeFitWidthScale]);

  // Render pages cleanly onto canvases at current scale * devicePixelRatio
  useEffect(() => {
    if (pages.length === 0) return;
    let cancelled = false;

    for (const prevTask of renderTasksRef.current) {
      try {
        prevTask.cancel();
      } catch {
        // ignore cancel
      }
    }
    renderTasksRef.current = [];

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    async function renderAllPages() {
      for (let idx = 0; idx < pages.length; idx += 1) {
        if (cancelled) return;
        const page = pages[idx];
        const canvas = canvasRefs.current[idx];
        if (!canvas) continue;

        const cssViewport = page.getViewport({ scale });
        const pixelViewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.max(1, Math.floor(pixelViewport.width));
        canvas.height = Math.max(1, Math.floor(pixelViewport.height));
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const renderTask = page.render({
          canvas,
          viewport: pixelViewport,
        });
        renderTasksRef.current.push(renderTask);

        try {
          await renderTask.promise;
        } catch {
          // ignore cancel on rapid zoom changes
        }
      }
    }

    renderAllPages();

    return () => {
      cancelled = true;
      for (const task of renderTasksRef.current) {
        try {
          task.cancel();
        } catch {
          // ignore cancel
        }
      }
    };
  }, [pages, scale]);

  // Multi-touch pinch-to-zoom + trackpad/Ctrl+wheel zoom inside PDF viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let pinchStartDist = 0;
    let activeRatio = 1;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        pinchStartDist = getTouchDistance(e.touches);
        activeRatio = 1;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDistance(e.touches);
        activeRatio = clampScale(scale * (dist / pinchStartDist)) / scale;
        setPinchPreview(activeRatio);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2 && pinchStartDist > 0) {
        pinchStartDist = 0;
        if (Math.abs(activeRatio - 1) > 0.01) {
          setScale((prev) => clampScale(prev * activeRatio));
        }
        activeRatio = 1;
        setPinchPreview(1);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const factor = Math.exp(-e.deltaY * 0.004);
        setScale((prev) => clampScale(prev * factor));
      }
    };

    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", onTouchEnd, { passive: true });
    stage.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", onTouchEnd);
      stage.removeEventListener("wheel", onWheel);
    };
  }, [scale]);

  // Clamp dragged floating download button inside viewport on resize
  useEffect(() => {
    const onResize = () => {
      const btn = floatBtnRef.current;
      if (!btn) return;
      const maxLeftShift = Math.max(
        0,
        window.innerWidth - btn.offsetWidth - 36,
      );
      const maxUpShift = Math.max(
        0,
        window.innerHeight - btn.offsetHeight - 36,
      );
      setDragOffset((prev) => ({
        x: Math.min(12, Math.max(-maxLeftShift, prev.x)),
        y: Math.min(12, Math.max(-maxUpShift, prev.y)),
      }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOffsetX: dragOffset.x,
      startOffsetY: dragOffset.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const dx = e.clientX - session.startClientX;
    const dy = e.clientY - session.startClientY;
    if (Math.hypot(dx, dy) > 5) {
      session.moved = true;
    }

    const btn = floatBtnRef.current;
    const btnWidth = btn ? btn.offsetWidth : 168;
    const btnHeight = btn ? btn.offsetHeight : 52;
    const maxLeftShift = Math.max(0, window.innerWidth - btnWidth - 36);
    const maxUpShift = Math.max(0, window.innerHeight - btnHeight - 36);

    setDragOffset({
      x: Math.min(12, Math.max(-maxLeftShift, session.startOffsetX + dx)),
      y: Math.min(12, Math.max(-maxUpShift, session.startOffsetY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (session && session.pointerId === e.pointerId) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setIsDragging(false);
    }
  };

  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragSessionRef.current?.moved) {
      e.preventDefault();
      dragSessionRef.current = null;
      return;
    }
    dragSessionRef.current = null;
  };

  const displayZoom = Math.round(scale * pinchPreview * 100);

  return (
    <main id="mxd-page-content" className="kj-resume-shell">
      <div className="kj-resume-toolbar" aria-label="Resume zoom controls">
        <div className="kj-resume-toolbar__meta">
          <span className="kj-resume-toolbar__title">Curriculum Vitae</span>
          {pages.length > 0 ? (
            <span className="kj-resume-toolbar__pages">
              {pages.length} {pages.length === 1 ? "page" : "pages"}
            </span>
          ) : null}
        </div>
        <div className="kj-resume-toolbar__controls">
          <button
            type="button"
            className="kj-resume-ctrl-btn"
            aria-label="Zoom out resume"
            onClick={() => setScale((prev) => clampScale(prev - 0.15))}
          >
            <i className="ph-bold ph-minus" />
          </button>
          <span className="kj-resume-zoom-readout" aria-live="polite">
            {displayZoom}%
          </span>
          <button
            type="button"
            className="kj-resume-ctrl-btn"
            aria-label="Zoom in resume"
            onClick={() => setScale((prev) => clampScale(prev + 0.15))}
          >
            <i className="ph-bold ph-plus" />
          </button>
          <button
            type="button"
            className="kj-resume-fit-btn"
            onClick={() => setScale(computeFitWidthScale())}
          >
            Fit
          </button>
        </div>
      </div>

      <div ref={stageRef} className="kj-resume-stage" data-lenis-prevent>
        {loading ? (
          <div className="kj-resume-state">
            <p className="t-bright t-large">Loading resume...</p>
          </div>
        ) : null}
        {errorMsg ? (
          <div className="kj-resume-state">
            <p className="t-bright t-large" style={{ marginBottom: "1.2rem" }}>
              Unable to render inline preview: {errorMsg}
            </p>
            <a
              className="btn btn-default btn-opposite"
              href={pdfUrl}
              download={fileName}
            >
              <span className="btn-caption">Download Resume PDF</span>
              <i className="ph-bold ph-download-simple" />
            </a>
          </div>
        ) : null}
        <div
          className="kj-resume-pages"
          style={
            pinchPreview !== 1
              ? {
                  transform: `scale(${pinchPreview})`,
                  transformOrigin: "top center",
                }
              : undefined
          }
        >
          {pages.map((page, index) => (
            <div key={page.pageNumber} className="kj-resume-page-frame">
              <canvas
                ref={(el) => {
                  canvasRefs.current[index] = el;
                }}
                aria-label={`Resume page ${page.pageNumber}`}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        ref={floatBtnRef}
        className={`kj-resume-float ${isDragging ? "is-dragging" : ""}`}
        style={{
          transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <span className="kj-resume-float__grip" aria-hidden="true">
          <i className="ph-bold ph-dots-six-vertical" />
        </span>
        <a
          className="btn btn-default btn-opposite kj-resume-float__btn"
          href={pdfUrl}
          download={fileName}
          onClick={handleDownloadClick}
          draggable={false}
          aria-label="Download resume PDF (drag button to reposition)"
        >
          <span className="btn-caption">Download</span>
          <i className="ph-bold ph-download-simple" />
        </a>
      </div>
    </main>
  );
}
