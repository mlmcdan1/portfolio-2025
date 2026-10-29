"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./HeroTv.module.css";

const illustration = "/images/3d-Models/Me/biggerScreen_smallerMe-transparent.png";

// Project the complete video rectangle onto the glass in the original artwork.
function screenProjection(width: number) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = [214, 612, 820, 538, 801, 992, 182, 1014];
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const denominator = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / denominator;
  const h = (dx1 * dy3 - dx3 * dy1) / denominator;
  const scale = width / 1225;
  const a = (x1 - x0 + g * x1) / 1225;
  const b = (y1 - y0 + g * y1) / 1225;
  const c = (x3 - x0 + h * x3) / 1284;
  const d = (y3 - y0 + h * y3) / 1284;
  return `matrix3d(${a},${b},0,${g / width},${c},${d},0,${h / (1284 * scale)},0,0,1,0,${x0 * scale},${y0 * scale},0,1)`;
}

export default function HeroTv() {
  const tv = useRef<HTMLDivElement>(null);
  const screenPlane = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const host = tv.current;
    if (!host) return;
    function alignScreen() {
      if (host && screenPlane.current && host.clientWidth > 0) {
        screenPlane.current.style.transform = screenProjection(host.clientWidth);
      }
    }
    alignScreen();
    const resize = new ResizeObserver(alignScreen);
    resize.observe(host);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    let disposed = false;
    const image = new window.Image();
    image.onload = () => {
      if (disposed) return;
      const canvas = overlay.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;
      context.drawImage(image, 0, 0, 1225, 1284);
      // Key only the TV glass, leaving the character, bezel and power light intact.
      const screen = context.getImageData(170, 535, 660, 485);
      for (let i = 0; i < screen.data.length; i += 4) {
        const red = screen.data[i];
        const green = screen.data[i + 1];
        const blue = screen.data[i + 2];
        const dominance = green - Math.max(red, blue);
        if (green > 65 && dominance > 30) {
          screen.data[i + 3] *= 1 - Math.min(1, (dominance - 30) / 35);
        }
      }
      context.putImageData(screen, 170, 535);
      setReady(true);
    };
    image.src = illustration;
    return () => { disposed = true; image.onload = null; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updatePlayback() {
      if (motion.matches) video.current?.pause();
      else void video.current?.play().catch(() => { /* Play control remains available. */ });
    }
    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, [ready]);

  function togglePlayback() {
    if (video.current?.paused) void video.current.play().catch(() => {});
    else video.current?.pause();
  }

  return (
    <div ref={tv} className={styles.tv}>
      <Image src={illustration} alt="Matthew sitting on a retro TV playing a website showcase" width={1225} height={1284} sizes="(min-width: 1024px) 448px, (min-width: 768px) 40vw, (min-width: 400px) 352px, 90vw" priority className={`${styles.illustration} ${ready ? styles.hidden : ""}`} />
      <div ref={screenPlane} className={`${styles.screen} ${ready ? "" : styles.hidden}`}>
        <video ref={video} src="/videos/newSite.mp4" muted loop playsInline preload="metadata" aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      </div>
      <canvas ref={overlay} width={1225} height={1284} role="img" aria-label="Matthew sitting on a retro TV playing a website showcase" aria-hidden={!ready} className={`${styles.overlay} ${ready ? "" : styles.hidden}`} />
      {ready && <button type="button" className={styles.playback} onClick={togglePlayback} aria-label={playing ? "Pause TV video" : "Play TV video"}>
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span> {playing ? "Pause TV" : "Play TV"}
      </button>}
    </div>
  );
}
