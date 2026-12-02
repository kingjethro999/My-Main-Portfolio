"use client";

import React, { useState } from "react";
import VideoModal from "./VideoModal";

interface VideoModalButtonProps {
  videoSrc: string;
  buttonClassName?: string;
  iconClassName?: string;
}

export default function VideoModalButton({
  videoSrc,
  buttonClassName = "btn btn-round btn-round-medium btn-accent slide-right anim-no-delay showreel-trigger",
  iconClassName = "ph-fill ph-play",
}: VideoModalButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={buttonClassName}
      >
        <i className={iconClassName} />
      </button>
      <VideoModal videoSrc={videoSrc} open={open} setOpen={setOpen} />
    </>
  );
}
