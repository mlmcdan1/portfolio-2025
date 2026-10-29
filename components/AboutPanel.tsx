import Image from "next/image";
import ShowreelVideo from "./ShowreelVideo";

export default function AboutPanel() {
  return (
    <section
      id="about"
      aria-labelledby="showcase-heading"
      className="relative left-1/2 my-8 w-screen -translate-x-1/2 scroll-mt-20 bg-[#f8ce55] text-[#0b0b0b] sm:my-12"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-16">
          <p className="text-xs font-medium uppercase tracking-[0.14em]">
            01 / A closer look
          </p>
          <h2
            id="showcase-heading"
            className="text-[clamp(2.25rem,4.1vw,4rem)] font-medium leading-[1.08] tracking-[-0.04em] sm:text-right"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Creative ideas.
            <br />
            Thoughtful details.
            <br />
            Built for real people.
          </h2>
        </div>
        <div className="mt-12 grid items-end gap-12 sm:mt-16 lg:mt-24 lg:grid-cols-[0.9fr_1.5fr] lg:gap-10 xl:gap-16">
          <p className="max-w-[28rem] font-serif text-2xl leading-[1.45] tracking-[-0.015em] lg:pb-8 xl:text-[1.75rem]">
            I bring a creative eye and an engineer&apos;s mindset to the web.
            I turn ideas into expressive, easy-to-use experiences, balancing
            playful details with clear design and reliable code.
          </p>
          <figure className="min-w-0">
            <div className="relative ml-[28%] flex aspect-video min-h-[11rem] w-[72%] items-center justify-center rounded-md border border-black/35 bg-black sm:min-h-0 lg:ml-[25%] lg:w-[75%]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-2 w-[24%] -translate-x-[145%] rounded-[50%] bg-black/15 blur-sm"
              />
              <Image
                src="/images/3d-Models/Me/3DMe_leaningOnVideo.png"
                alt=""
                width={1263}
                height={1245}
                sizes="(min-width: 1440px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 55vw, 240px"
                className="pointer-events-none absolute bottom-0 left-0 z-10 h-[calc(100%+2rem)] w-auto max-w-none -translate-x-[52%] select-none"
              />
              <ShowreelVideo />
            </div>
            <figcaption className="ml-[28%] mt-4 text-[10px] uppercase tracking-[0.1em] sm:text-xs lg:ml-[25%]">
              Design. Develop. Refine.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
