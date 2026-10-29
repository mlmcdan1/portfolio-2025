import Image from "next/image";
import HeroTv from "./HeroTv";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative py-6 sm:py-10"
    >
      <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <div className="relative mx-auto w-full max-w-xl text-center md:text-left">
          <Image
            src="/images/3d-Models/Webdev.png"
            alt="Webdev in colorful painted 3D lettering"
            width={1774}
            height={887}
            sizes="(min-width: 480px) 360px, 85vw"
            priority
            className="mx-auto h-auto w-[85%] max-w-[22.5rem] -rotate-3 md:ml-0"
          />
          <h1
            id="hero-heading"
            className="mt-4 text-3xl leading-[1.1] text-[var(--ink)] sm:text-4xl lg:text-5xl"
          >
            Creative thinking.
            <br />
            Thoughtful code.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] md:ml-0 sm:text-lg">
            I&apos;m Matthew, a software engineer with a creative eye. I turn ideas
            into expressive, easy-to-use web experiences, pairing playful details
            with thoughtful design and solid engineering.
          </p>
          <a
            href="#latest"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
          >
            Explore my work
            <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none">
              &rarr;
            </span>
          </a>
        </div>
        <div className="flex justify-center md:justify-end">
          <HeroTv />
        </div>
      </div>
    </section>
  );
}
