import { useState } from "react";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import { ScreenHeading } from "../screen-heading";

type ProjectFilter = "All" | "Mobile" | "Web";

const filters: readonly ProjectFilter[] = ["All", "Mobile", "Web"];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-[6cqw] border border-ink/10 bg-white/65 p-[4cqw]">
      <a
        href={project.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.name} image at full size (opens in a new tab)`}
        className="relative mb-[4cqw] block aspect-[3/2] cursor-zoom-in overflow-hidden rounded-[4cqw] border border-ink/5 bg-white"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 767px) 90vw, 300px"
          className="object-contain"
        />
      </a>

      {project.tags.length > 0 && (
        <ul className="mb-[3cqw] flex flex-wrap gap-[1.5cqw]" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-[#eee5f7] px-[2.5cqw] py-[1cqw] text-phone-label font-medium">{tag}</li>
          ))}
        </ul>
      )}
      <h3 className="font-serif text-[8cqw] leading-tight tracking-tight">{project.name}</h3>
      <p className="mt-[3cqw] text-phone-small leading-relaxed text-muted">{project.description}</p>

      <details className="mt-[4cqw] border-t border-ink/10 pt-[3cqw]">
        <summary className="cursor-pointer py-[2cqw] text-phone-small font-semibold marker:text-orange">What I worked on</summary>
        <ul className="mt-[3cqw] list-disc space-y-[2cqw] pl-[4cqw] text-phone-small leading-relaxed marker:text-orange">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </details>

      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-[4cqw] flex min-h-11 items-center justify-center rounded-full border border-ink/20 px-[4cqw] text-phone-small font-semibold transition hover:border-orange hover:bg-orange/5 hover:text-orange">
          Visit project
          <span className="sr-only">: {project.name} (opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}

export function WorkScreen() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visibleProjects = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Mobile") return project.category === "Mobile app";
    return project.category !== "Mobile app";
  });

  return (
    <div>
      <ScreenHeading title="Work" description="Investment apps, property websites, and online stores. A few things I’ve helped bring to life." />

      <div className="mb-[5cqw] flex gap-[2cqw]" role="group" aria-label="Filter projects">
        {filters.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            aria-controls="project-list"
            className={`min-h-10 flex-1 rounded-full border px-[4cqw] py-[2cqw] text-phone-small font-medium transition ${filter === option ? "border-ink bg-ink text-cream" : "border-ink/15 hover:border-ink/40"}`}
          >
            {option}
          </button>
        ))}
      </div>

      <p className="mb-[4cqw] text-phone-label text-muted" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} · {filter === "All" ? "Mobile & web" : filter}</p>
      <div id="project-list" className="space-y-[5cqw]">
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}
