"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { projects } from "@/data/projectData";
import { wordSprout } from "@/data/wordSprout";
import styles from "./ShowcaseCarousel.module.css";

function PeekingCharacter() {
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const head = headRef.current;
    if (!head) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const eyes = Array.from(head.querySelectorAll<HTMLElement>("[data-eye]"));
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      eyes.forEach((eye) => {
        eye.style.removeProperty("--eye-x");
        eye.style.removeProperty("--eye-y");
      });
    };
    const update = () => {
      frame = 0;
      const bounds = head.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      eyes.forEach((eye, index) => {
        const centerX = bounds.left + bounds.width * (index === 0 ? 0.530 : 0.671);
        const centerY = bounds.top + bounds.height * (index === 0 ? 0.297 : 0.364);
        const dx = pointerX - centerX;
        const dy = pointerY - centerY;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(Math.hypot(dx, dy) / 260, 1);
        eye.style.setProperty("--eye-x", `${Math.cos(angle) * distance * bounds.width * 0.0105}px`);
        eye.style.setProperty("--eye-y", `${Math.sin(angle) * distance * bounds.height * 0.006}px`);
      });
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const preferenceChanged = () => { if (!media.matches) reset(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    media.addEventListener("change", preferenceChanged);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      media.removeEventListener("change", preferenceChanged);
    };
  }, []);

  return (
    <div ref={headRef} aria-hidden="true" className={`${styles.mascot} mx-auto -mb-3.5 w-52 sm:-mb-5 sm:w-72`}>
      <Image src="/images/3d-Models/Me/3dMe_overLooking.png" alt="" width={1374} height={1145} priority sizes="(min-width: 640px) 288px, 208px" className="block h-auto w-full" />
      <span data-eye className={`${styles.pupil} ${styles.leftEye}`} />
      <span data-eye className={`${styles.pupil} ${styles.rightEye}`} />
    </div>
  );
}

type ShowcaseProject = {
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveLink?: string;
  repoLink?: string;
};

const showcaseProjects: ShowcaseProject[] = [wordSprout, ...projects];
const collections = {
  all: showcaseProjects,
  featured: showcaseProjects.filter((project) => ["Word Sprout", "Smart Movie AI", "Weather App"].includes(project.title)),
  web: projects.filter((project) => project.title !== "Ecommerce Backend API"),
  games: [wordSprout] as ShowcaseProject[],
  api: projects.filter((project) => project.title === "Ecommerce Backend API"),
};

type Filter = keyof typeof collections;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "web", label: "Web apps" },
  { id: "games", label: "Mobile games" },
  { id: "api", label: "APIs" },
];
const cardAspects = ["aspect-[5/4] sm:aspect-square", "aspect-[5/4]", "aspect-[5/4] sm:aspect-[1/1.05]", "aspect-[5/4] sm:aspect-[4/5]", "aspect-[5/4]", "aspect-[5/4] sm:aspect-square"];

function measureGallery(track: HTMLDivElement, total: number) {
  const card = track.querySelector<HTMLElement>("[data-project-card]");
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = (card?.getBoundingClientRect().width || track.clientWidth) + gap;
  const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
  const start = Math.min(Math.max(0, Math.round(track.scrollLeft / step)), Math.max(0, total - visible));
  return { step, start, end: Math.min(total, start + visible), max: Math.max(0, track.scrollWidth - track.clientWidth) };
}

export default function ShowcaseCarousel() {
  const [filter, setFilter] = useState<Filter>("all");
  const [range, setRange] = useState({ start: 0, end: 1 });
  const [canScroll, setCanScroll] = useState(false);
  const startRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const visibleProjects = collections[filter];

  const syncRange = () => {
    const track = trackRef.current;
    if (!track) return;
    const info = measureGallery(track, visibleProjects.length);
    startRef.current = info.start;
    setRange((previous) => previous.start === info.start && previous.end === info.end ? previous : { start: info.start, end: info.end });
    setCanScroll(info.max > 1);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    startRef.current = 0;
    track.scrollTo({ left: 0, behavior: "instant" });
    const observer = new ResizeObserver(() => {
      const before = measureGallery(track, visibleProjects.length);
      track.scrollTo({ left: Math.min(startRef.current * before.step, before.max), behavior: "instant" });
      const info = measureGallery(track, visibleProjects.length);
      startRef.current = info.start;
      setRange({ start: info.start, end: info.end });
      setCanScroll(info.max > 1);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [filter, visibleProjects.length]);

  const navigate = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const info = measureGallery(track, visibleProjects.length);
    const wrap = direction === 1 ? track.scrollLeft >= info.max - 2 : track.scrollLeft <= 2;
    const next = wrap ? (direction === 1 ? 0 : info.max) : Math.max(0, Math.min(info.max, track.scrollLeft + direction * info.step));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: next, behavior: reduceMotion || wrap ? "instant" : "smooth" });
  };
  const handleKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const track = trackRef.current;
      if (track) track.scrollTo({ left: event.key === "Home" ? 0 : track.scrollWidth, behavior: "instant" });
    }
  };

  return (
    <section aria-label="Project showcase" className="mt-5">
      <div className="relative min-h-[17rem] sm:min-h-[19rem] lg:min-h-[21rem]">
        <div role="group" aria-label="Filter projects" className="relative z-20 flex w-fit flex-col items-start">
          {filters.map((item) => (
            <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)} className="group flex min-h-11 items-center gap-2 rounded-sm font-mono text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]">
              <span className={`rounded-sm px-2 py-1 ${filter === item.id ? "bg-[#151515] text-[#faf7f0]" : "bg-black/[0.04] group-hover:bg-black/10"}`}>{item.label}</span>
              <span className="text-xs">({collections[item.id].length})</span>
            </button>
          ))}
        </div>
        <div className={`absolute bottom-0 z-20 -translate-x-1/2 ${visibleProjects.length === 1 ? "left-[45%] sm:left-[25%] lg:left-[16%] xl:left-[12%]" : "left-[68%] sm:left-[75%] lg:left-1/2 xl:left-[37%]"}`}>
          <PeekingCharacter />
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project cards. Scroll horizontally or use left and right arrow keys."
        aria-describedby={canScroll ? "showcase-scroll-hint" : undefined}
        tabIndex={0}
        onScroll={syncRange}
        onKeyDown={handleKeys}
        className={`${styles.track} relative z-10 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]`}
      >
        {visibleProjects.map((project) => {
          const originalIndex = showcaseProjects.indexOf(project);
          const internal = project.liveLink?.startsWith("/") ?? false;
          const newTab = internal ? "" : " (opens in a new tab)";
          const titleId = `showcase-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <article key={project.title} data-project-card aria-labelledby={titleId} className={styles.slide}>
              <a
                href={project.liveLink || project.repoLink}
                target={internal ? undefined : "_blank"}
                rel={internal ? undefined : "noopener noreferrer"}
                aria-label={`View ${project.title} project${newTab}`}
                className={`group relative flex items-center justify-center overflow-hidden rounded-md bg-[#111111] p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f8ce55] ${cardAspects[originalIndex]}`}
              >
                <div className="relative aspect-video w-full transition-transform duration-500 group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none">
                  <Image src={project.imageUrl} alt={`${project.title} interface preview`} fill priority={originalIndex < 2} sizes="(min-width: 1600px) 330px, (min-width: 1280px) 22vw, (min-width: 1024px) 29vw, (min-width: 640px) 43vw, 75vw" className="object-contain" />
                </div>
                <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.08em] text-white/60">{project.title === "Word Sprout" ? "Mobile game / Coming soon" : project.title === "Ecommerce Backend API" ? "Backend / API" : "Web application"}</span>
                <span aria-hidden="true" className="absolute right-4 top-4 text-sm text-white/60">↗</span>
              </a>
              <div className="mt-2 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <h2 id={titleId} className="max-w-full font-mono text-sm font-normal leading-relaxed tracking-normal">
                  <a href={project.liveLink || project.repoLink} target={internal ? undefined : "_blank"} rel={internal ? undefined : "noopener noreferrer"} aria-label={`${project.title} project${newTab}`} className="inline-block max-w-full rounded-full bg-[#111111] px-3 py-1 text-[#faf7f0] hover:bg-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]">{project.title}</a>
                </h2>
                {project.repoLink ? (
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code (opens in a new tab)`} className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] text-[var(--muted)] underline underline-offset-4 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]">Code <span aria-hidden="true">↗</span></a>
                ) : null}
              </div>
              <p className="sr-only">{project.description} {project.techStack.join(", ")}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-4">
        <div className="min-w-0">
          <p role="status" className="font-mono text-[11px] text-[var(--muted)]">
            {visibleProjects.length === 1 ? "1 project" : range.end === range.start + 1 ? `${range.start + 1} of ${visibleProjects.length} projects` : `${range.start + 1}–${range.end} of ${visibleProjects.length} projects`}
          </p>
          <div className="mt-1 min-h-5">
            {canScroll ? (
              <p id="showcase-scroll-hint" className="flex items-center gap-3 font-mono text-[11px] text-[var(--muted)]">
                <span className={styles.scrollLabel}>Scroll to explore</span>
                <span className={styles.swipeLabel}>Swipe to explore</span>
                <span aria-hidden="true" className={`${styles.scrollHintArrow} inline-block text-base text-[var(--ink)]`}>↔</span>
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" disabled={!canScroll} onClick={() => navigate(-1)} aria-label="Previous projects" className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 text-xl hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-black">←</button>
          <button type="button" disabled={!canScroll} onClick={() => navigate(1)} aria-label="Next projects" className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 text-xl hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-black">→</button>
        </div>
      </div>
    </section>
  );
}
