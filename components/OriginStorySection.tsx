import Image from "next/image";

export default function OriginStorySection() {
  return (
    <section
      id="why-i-build"
      aria-labelledby="why-heading"
      className="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-20 bg-[#e9e6e0] text-[#141414]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
        <div className="flex items-center justify-between gap-6 border-t border-black/25 pt-5">
          <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] sm:text-xs">
            01 / Why I Chose This Path
          </p>
          <span aria-hidden="true" className="font-mono text-xl text-[var(--blue)]">↗</span>
        </div>

        <h2
          id="why-heading"
          className="relative z-10 mt-8 text-[clamp(2.4rem,7.4vw,6.75rem)] leading-[0.98] tracking-[-0.055em] sm:mt-12"
        >
          <span className="block">IT STARTED</span>
          <span className="mt-1 block">WITH <span className="block sm:inline">CURIOSITY.</span></span>
        </h2>

        <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16 xl:gap-24">
          <figure className="relative mx-auto w-full max-w-[30rem] self-start lg:mt-6">
            <div aria-hidden="true" className="absolute inset-x-5 bottom-[12%] top-[20%] -rotate-[5deg] rounded-sm border border-black/10 bg-[#d2cdc3] sm:inset-x-3" />
            <svg
              aria-hidden="true"
              viewBox="0 0 320 120"
              fill="none"
              className="pointer-events-none absolute -left-2 top-[49%] z-10 w-[62%] -rotate-12 text-[var(--blue)]"
            >
              <path d="M12 95C-2 15 122-10 224 28c52 19 65 48 59 69" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
            </svg>
            <Image
              src="/images/3d-Models/3D_confused.png"
              alt="3D illustration of Matthew puzzling over a phone, laptop, and tangled cables"
              width={1024}
              height={1536}
              sizes="(min-width: 1440px) 480px, (min-width: 1024px) 40vw, (min-width: 528px) 480px, 90vw"
              className="relative z-10 mx-auto h-auto w-full"
            />
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-[7%] z-20 rotate-[8deg] sm:-right-2">
              <span className="font-serif text-2xl italic text-[var(--blue)] sm:text-3xl">what if?</span>
              <svg viewBox="0 0 80 72" fill="none" className="ml-3 mt-1 h-14 w-16 text-[var(--blue)]">
                <path d="M8 6c46 0 60 20 47 54m-7-12 7 13 13-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <figcaption className="relative z-10 mt-4 flex items-start gap-3 border-t border-black/20 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.06em] sm:text-[11px]">
              <span aria-hidden="true" className="text-[var(--blue)]">✳</span>
              A lot of questions. A whole new direction.
            </figcaption>
          </figure>

          <div className="min-w-0 lg:pt-4">
            <div className="max-w-lg">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#514e49] sm:text-[11px]">01 — The familiar</p>
              <p className="mt-4 text-lg leading-relaxed sm:text-xl">
                I grew up around technology. To us, it mostly meant texting,
                playing games, and staying connected.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#514e49] sm:text-lg">
                What we weren&apos;t shown was how people were using those same
                tools to build businesses, change lives, and create something of their own.
              </p>
            </div>

            <div className="relative my-8 border-y border-black/20 py-8 sm:my-10 sm:py-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#514e49] sm:text-[11px]">02 — The discovery</p>
              <h3 className="mt-5 max-w-lg text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-[1.12] tracking-[-0.035em]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                I became interested in what I could <span className="underline decoration-[var(--blue)] decoration-2 underline-offset-[6px]">make.</span>
                <br />
                Not just what I could use.
              </h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#514e49] sm:text-lg">
                Discovering that side of technology opened up a new world.
                Learning to turn an idea into something real drew me into
                development. It still keeps me curious today.
              </p>
              <p className="mt-7 flex items-start gap-3 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.12em] sm:text-xs">
                <span aria-hidden="true" className="text-[var(--blue)]">↳</span>
                That curiosity changed everything.
              </p>
            </div>

            <div className="max-w-lg">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#514e49] sm:text-[11px]">03 — The purpose</p>
              <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.025em] sm:text-3xl" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                Now, I want to pass it on.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#514e49] sm:text-lg">
                I want to help others discover those possibilities, especially
                people who haven&apos;t been shown where to start. By sharing what
                I learn, I hope to make creating with technology more accessible,
                without financial strain getting in the way.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
