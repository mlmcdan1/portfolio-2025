"use client";

import { useEffect, useRef } from "react";

export default function ShowreelVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updatePlayback() {
      if (motion.matches) video.current?.pause();
      else void video.current?.play().catch(() => { /* Native controls remain available. */ });
    }
    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <video ref={video} src="/videos/loopedVideo.mp4" muted loop playsInline controls preload="metadata" aria-label="Matthew’s design and development showreel" className="absolute inset-0 h-full w-full rounded-md object-contain" />
  );
}
