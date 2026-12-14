import Image from "next/image";
import { biography, beyondCode, portfolio, workingPrinciples } from "@/data/portfolio";
import { ScreenHeading } from "../screen-heading";

export function AboutScreen() {
  return (
    <div>
      <ScreenHeading title="About me" />

      <div className="relative mb-[6cqw] aspect-[4/5] overflow-hidden rounded-[7cqw] bg-ink/5">
        <Image
          src="/images/rhoy-portrait.jpeg"
          alt={`Portrait of ${portfolio.name}`}
          fill
          sizes="(max-width: 767px) 90vw, 300px"
          className="object-cover object-[center_35%]"
        />
      </div>

      <h3 className="mb-[4cqw] font-serif text-[9cqw] leading-tight tracking-tight">Hi, I’m {portfolio.name}.</h3>
      <div className="space-y-[4cqw] text-phone-body leading-relaxed text-muted">
        {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <section className="mt-[6cqw] rounded-[6cqw] border border-ink/10 bg-white/65 p-[5cqw]" aria-labelledby="working-principles-heading">
        <h3 id="working-principles-heading" className="mb-[4cqw] font-serif text-[7.5cqw] leading-none">How I work</h3>
        <ul className="space-y-[3cqw] pl-[4cqw] text-phone-small leading-relaxed marker:text-ink list-disc">
          {workingPrinciples.map((principle) => (
            <li key={principle.title}><strong className="font-semibold">{principle.title}</strong> {principle.description}</li>
          ))}
        </ul>
      </section>

      <section className="mt-[5cqw] rounded-[6cqw] bg-[#ffe8bf] p-[5cqw]" aria-labelledby="beyond-code-heading">
        <h3 id="beyond-code-heading" className="mb-[3cqw] font-serif text-[7.5cqw] leading-none">Beyond code</h3>
        <p className="text-phone-small leading-relaxed">{beyondCode}</p>
      </section>
    </div>
  );
}
