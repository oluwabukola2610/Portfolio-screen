import { exploringTopics } from "@/data/portfolio";
import { ScreenHeading } from "../screen-heading";

export function ExploringScreen({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <div>
      <ScreenHeading title="Exploring" description="I’m not done learning. React Native is home, and I’m curious about where else tech could take me." />

      <section>
        <h3 className="mb-[4cqw] text-phone-label font-bold tracking-widest text-muted uppercase">Curious about</h3>
        <div className="space-y-[4cqw]">
          {exploringTopics.map((topic) => (
            <article key={topic.title} className="rounded-[5cqw] border border-ink/10 bg-white/60 p-[5cqw]">
              <h4 className={`inline-block rounded-full px-[4cqw] py-[2cqw] text-phone-small font-medium ${topic.color}`}>{topic.title}</h4>
              <p className="mt-[3cqw] text-phone-small leading-relaxed text-muted">{topic.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-[7cqw]">
        <h3 className="mb-[3cqw] text-phone-label font-bold tracking-widest text-muted uppercase">Still going deep on</h3>
        <ul className="flex flex-wrap gap-[2cqw]">
          {["React Native", "TypeScript"].map((tool) => <li key={tool} className="rounded-full bg-[#ffcc75] px-[4cqw] py-[2.5cqw] text-phone-small font-medium">{tool}</li>)}
        </ul>
      </section>

      <div className="mt-[7cqw] rounded-[6cqw] border border-ink/10 bg-white/65 p-[5cqw]">
        <p className="text-phone-small leading-relaxed">Building something in these areas, or hiring for a mobile role? Let’s talk.</p>
        <button onClick={onOpenContact} className="mt-[4cqw] min-h-11 w-full rounded-full bg-ink px-[4cqw] py-[3cqw] text-phone-small font-semibold text-cream transition hover:bg-[#3c2454]">Get in touch</button>
      </div>
    </div>
  );
}
