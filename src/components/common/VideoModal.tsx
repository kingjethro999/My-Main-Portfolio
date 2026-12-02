"use client";

import React, { useEffect } from "react";

interface VideoModalProps {
  videoSrc: string;
  open: boolean;
  setOpen: (open: boolean) => void;
}

function getEmbedUrl(src: string): string | null {
  const ytMatch = src.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
  }
  const vimeoMatch = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }
  return null;
}

export default function VideoModal({
  videoSrc,
  open,
  setOpen,
}: VideoModalProps) {
  useEffect(() => {
    if (open) {
      document.body.classList.add("videoModal__bodyOpen");
    } else {
      document.body.classList.remove("videoModal__bodyOpen");
    }
    return () => {
      document.body.classList.remove("videoModal__bodyOpen");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  if (!open) return null;

  const embedUrl = getEmbedUrl(videoSrc);

  return (
    <div
      className="videoModal__overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Showreel video"
      onClick={() => setOpen(false)}
    >
      <div className="videoModal__content" onClick={(e) => e.stopPropagation()}>
        <div className="videoModal__playerWrap">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title="Showreel Video"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          ) : (
            <video
              src={videoSrc}
              controls
              autoPlay
              playsInline
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
