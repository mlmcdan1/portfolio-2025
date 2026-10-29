import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import OriginStorySection from "@/components/OriginStorySection";
import AOSWrapper from "@/utils/AOSWrapper";

export const metadata: Metadata = {
  title: "About Matthew McDaniel | Software Engineer",
  description: "Meet the person behind the code: Matthew McDaniel, husband, father of two boys, gamer, outdoors enthusiast, and software engineer in Georgia.",
};

const education = [
  { year: "2025", title: "M.S. Software Engineering", school: "University of Maryland Global Campus", detail: "Graduated December 2025" },
  { year: "2023", title: "B.A. General Studies", school: "University of Mississippi", detail: "Graduated 2023" },
  { year: "2022", title: "Full-Stack Web Development Certificate", school: "Michigan State University", detail: "Completed November 2022" },
];

export default function AboutPage() {
  return (
    <AOSWrapper>
      <div className="pb-8">
        <section aria-labelledby="about-page-heading" className="grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em]">Behind the code / Matthew McDaniel</p>
            <h1 id="about-page-heading" className="mt-6 text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] tracking-[-0.045em]">
              Husband. Dad.
              <br />
              Gamer. Builder.
              <br />
              Matthew<span className="text-[var(--blue)]">.</span>
            </h1>
            <p className="mt-7 max-w-lg text-xl leading-relaxed text-[var(--ink)]">
              I&apos;m a husband, a dad to two boys, and a developer based in Georgia.
              There&apos;s a lot more to me than what you&apos;ll find in a project README.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--muted)]">
              Away from the keyboard, I love spending time with my family, getting
              into a game, and enjoying the outdoors. And if there&apos;s one holiday
              I look forward to most, it&apos;s Halloween.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#latest" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--ink)] px-6 py-3 font-semibold text-white transition-colors hover:bg-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)] motion-reduce:transition-none">
                Explore my work <span aria-hidden="true">↗</span>
              </Link>
              <a href="#contact" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-black/20 px-6 py-3 font-semibold hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                Get in touch <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <Image
                src="/images/me/family.png"
                alt="Matthew with his family"
                width={1254}
                height={1254}
                sizes="(min-width: 1024px) 400px, (min-width: 480px) 448px, 90vw"
                priority
                className="relative h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 flex justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em]">
              <span>Matthew &amp; family.</span>
              <span>Life beyond the screen.</span>
            </figcaption>
          </figure>
        </section>

        <OriginStorySection />

        <section aria-labelledby="perseverance-heading" className="relative left-1/2 w-screen -translate-x-1/2 bg-[#f8ce55] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.14em]">02 / A reminder for the journey</p>
            <h2 id="perseverance-heading" className="mt-6 text-5xl leading-none tracking-[-0.04em] sm:text-7xl">Keep going.</h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <blockquote className="max-w-2xl font-serif text-3xl leading-snug sm:text-4xl">
                &ldquo;Progress doesn&apos;t have to be fast to be worth making.&rdquo;
              </blockquote>
              <figure className="border-l border-black/30 pl-6">
                <blockquote className="text-lg leading-relaxed">
                  &ldquo;And let us not be weary in well doing: for in due season we shall reap, if we faint not.&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.08em]">
                  <a href="https://www.biblegateway.com/passage/?search=Galatians%206%3A9&amp;version=KJV" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                    Galatians 6:9 · KJV <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="foundations-heading" className="scroll-mt-24 py-14 sm:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.14em]">03 / The developer in me</p>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <h2 id="foundations-heading" className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Still learning.<br />Still building.
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-[var(--muted)]">
              Development is part of my story, too. My education gave me the foundations, and personal projects give me room to experiment and keep learning.
            </p>
          </div>

          <div className="mt-9 grid overflow-hidden rounded-lg border border-black/15 md:grid-cols-[0.8fr_1.2fr] sm:mt-10">
            <figure className="flex min-w-0 flex-col justify-between bg-[#1d1c1e] text-[#faf7f0]">
              <figcaption className="flex items-center justify-between gap-4 px-6 pb-6 pt-6 font-mono text-[10px] uppercase tracking-[0.08em] sm:px-8 sm:pt-8">
                <span>The foundations</span>
                <span className="text-[#f8ce55]">2022 — 2025</span>
              </figcaption>
              <Image
                src="/images/3d-Models/Me/3dMe_diploma-transparent.png"
                alt="3D illustration of Matthew in a graduation cap and gold stole, holding a diploma"
                width={1374}
                height={1145}
                sizes="(min-width: 1152px) 400px, (min-width: 768px) 38vw, (min-width: 432px) 384px, 90vw"
                className="mx-auto h-auto w-full max-w-sm md:max-w-none"
              />
            </figure>
            <ol className="min-w-0 px-6 sm:px-8">
              {education.map((item, index) => (
                <li key={item.title} className={`grid grid-cols-[2.5rem_1fr] gap-4 py-6 sm:grid-cols-[3rem_1fr] sm:py-7 ${index < education.length - 1 ? "border-b border-black/15" : ""}`}>
                  <span className="pt-1 font-mono text-[11px] text-[var(--muted)]">{item.year}</span>
                  <div>
                    <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">{item.school}</p>
                    <p className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.07em] text-[var(--muted)]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <div>
              <h3 className="text-sm font-semibold" style={{ fontFamily: "inherit" }}>Interfaces &amp; interactions</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">React · Next.js · TypeScript · Tailwind CSS</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold" style={{ fontFamily: "inherit" }}>Behind the scenes</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Node.js · Express · APIs · Git</p>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </AOSWrapper>
  );
}
