import Image from "next/image";
import { projects } from "@/data/projectData";

// Replace these titles when new work is ready to feature.
const latestProjects = ["Smart Movie AI", "Weather App"].map((title) => {
  const project = projects.find((item) => item.title === title);
  if (!project) throw new Error(`Missing featured project: ${title}`);
  return project;
});

type Project = (typeof latestProjects)[number];

function ProjectPanel({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article className={`flex min-w-0 flex-col rounded-sm bg-[#1d1c1e] p-5 text-[#faf7f0] sm:p-7 ${featured ? "min-h-[30rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:min-h-[48rem]" : "min-h-[28rem] lg:col-start-2 lg:row-start-1 lg:min-h-[31rem]"}`}>
      <div className={featured ? "" : "sm:text-right"}>
        <h3
          className="inline-block rounded-full bg-white/[0.06] px-4 py-2 text-xl font-medium leading-tight sm:text-2xl"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#faf7f0]/80">
          {featured ? "Find your next favorite film." : "A clearer outlook, wherever you are."}
        </p>
      </div>
      <a
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} live site (opens in a new tab)`}
        className={`group my-10 flex flex-1 items-center justify-center rounded-sm px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${featured ? "sm:px-8 lg:my-24" : "sm:px-5"}`}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-sm transition-transform duration-500 group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none">
          <Image
            src={project.imageUrl}
            alt={`${project.title} interface preview`}
            fill
            sizes={featured ? "(min-width: 1440px) 580px, (min-width: 1024px) 44vw, 85vw" : "(min-width: 1440px) 340px, (min-width: 1024px) 28vw, 85vw"}
            className="object-contain"
          />
        </div>
      </a>
      <div className={`flex flex-wrap gap-1.5 ${featured ? "" : "sm:justify-end"}`}>
        {project.techStack.map((tech) => (
          <span key={tech} className="bg-white/[0.06] px-2 py-1 font-mono text-[10px] leading-relaxed">
            {tech}
          </span>
        ))}
      </div>
      <div className={`mt-3 flex flex-wrap gap-x-5 ${featured ? "" : "sm:justify-end"}`}>
        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live site (opens in a new tab)`} className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          View project <span aria-hidden="true">↗</span>
        </a>
        <a href={project.repoLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code (opens in a new tab)`} className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Source code <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function LatestSection() {
  return (
    <section id="latest" aria-labelledby="latest-heading" className="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-20 bg-[#faf7f0] text-[#0b0b0b]">
      <div className="mx-auto grid max-w-[1536px] gap-8 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.3fr_0.85fr] lg:gap-x-[clamp(3rem,9vw,10rem)] lg:gap-y-16 lg:px-12">
        <div className="lg:col-start-2 lg:row-start-2 lg:self-end lg:text-right">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em]">02 / Selected work</p>
          <h2 id="latest-heading" className="text-5xl font-medium leading-none tracking-[-0.04em]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Latest
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed lg:ml-auto">
            A few things from my corner of the web. Built with curiosity, care, and a little personality.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 lg:justify-end">
            <span className="bg-[#f8ce55] px-2 py-1 font-mono text-[11px]">Web development</span>
            <span className="bg-black/5 px-2 py-1 font-mono text-[11px]">Selected projects / 02</span>
          </div>
        </div>
        <ProjectPanel project={latestProjects[0]} featured />
        <ProjectPanel project={latestProjects[1]} featured={false} />
      </div>
    </section>
  );
}
