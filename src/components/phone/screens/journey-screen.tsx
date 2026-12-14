import { experiences } from "@/data/experience";
import { ScreenHeading } from "../screen-heading";

export function JourneyScreen() {
  return (
    <div>
      <ScreenHeading title="Journey" description="The teams, products, and experiences that have shaped how I build." />

      <ol className="ml-[2cqw] border-l border-ink/25 pl-[7cqw]">
        {experiences.map((experience) => (
          <li key={experience.id} className="relative pb-[8cqw] last:pb-[2cqw]">
            <span className={`absolute top-[1cqw] -left-[9.5cqw] size-[5cqw] rounded-full border-2 border-ink ${experience.current ? "bg-coral" : "bg-mint"}`} aria-hidden="true" />
            <p className="text-phone-label font-bold tracking-wider text-muted uppercase">{experience.current ? "Now · " : ""}{experience.company}</p>
            <h3 className="mt-[2cqw] font-serif text-[8cqw] leading-[1.05] tracking-tight">{experience.position}</h3>
            <p className="mt-[2cqw] text-phone-label text-muted">{experience.location}</p>
            <p className="mt-[3cqw] text-phone-small leading-relaxed text-muted">{experience.description}</p>

            <details className="mt-[3cqw] rounded-[4cqw] border border-ink/10 bg-white/55 p-[3cqw]">
              <summary className="cursor-pointer py-[1.5cqw] text-phone-small font-semibold marker:text-orange">Role details</summary>
              <ul className="mt-[3cqw] list-disc space-y-[2cqw] pl-[4cqw] text-phone-small leading-relaxed marker:text-orange">
                {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <ul className="mt-[4cqw] flex flex-wrap gap-[1.5cqw]" aria-label="Technologies used">
                {experience.technologies.map((technology) => (
                  <li key={technology} className="rounded-full bg-[#eee5f7] px-[2.5cqw] py-[1cqw] text-phone-label">{technology}</li>
                ))}
              </ul>
              <a href={experience.url} target="_blank" rel="noopener noreferrer" className="mt-[4cqw] inline-flex min-h-10 items-center text-phone-small font-semibold text-orange underline underline-offset-4">
                Visit company<span className="sr-only">: {experience.company} (opens in a new tab)</span>
              </a>
            </details>
          </li>
        ))}
      </ol>

      <section className="mt-[6cqw] rounded-[6cqw] bg-[#ffe8bf] p-[5cqw]">
        <p className="text-phone-label font-bold tracking-widest text-muted uppercase">Next · Exploring</p>
        <h3 className="mt-[3cqw] font-serif text-[8cqw] leading-tight">Wherever tech goes next.</h3>
        <p className="mt-[3cqw] text-phone-small leading-relaxed text-muted">Senior mobile work, with room to keep learning about AI automation and cloud.</p>
      </section>
    </div>
  );
}
