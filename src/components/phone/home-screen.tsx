import { Icon } from "@/components/icon";
import { featuredProject, portfolio } from "@/data/portfolio";
import { phoneApps, type AppId } from "./apps";

interface HomeScreenProps {
  onOpenApp: (app: AppId) => void;
  onLock: () => void;
}

export function HomeScreen({ onOpenApp, onLock }: HomeScreenProps) {
  const github = portfolio.socialLinks.find((link) => link.id === "github");
  const linkedin = portfolio.socialLinks.find((link) => link.id === "linkedin");

  return (
    <div className="phone-scroll relative h-full animate-screen-in overflow-y-auto px-[4cqw] pt-[1cqw] pb-[8cqw] text-cream">
      <div className="flex min-h-full flex-col gap-[3cqw]">
        <section className="rounded-[7cqw] border border-white/15 bg-ink/75 p-[4cqw] backdrop-blur-xl" aria-label="Profile">
          <div className="flex items-center gap-[3cqw]">
            <span className="grid size-[13cqw] shrink-0 place-items-center rounded-full bg-[#ffcc75] text-phone-label font-semibold text-ink" aria-hidden="true">You</span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[5cqw] leading-tight font-bold tracking-tight" tabIndex={-1} data-screen-heading>{portfolio.name}</h2>
              <p className="mt-[1cqw] text-phone-label text-cream/80">{portfolio.role} · Lagos</p>
            </div>
            <button onClick={onLock} className="grid size-11 shrink-0 place-items-center rounded-full text-cream/65 transition hover:bg-white/10 hover:text-cream md:size-[10cqw]" aria-label="Lock phone">
              <Icon name="lock" className="size-[5cqw]" />
            </button>
          </div>

          <p className="mt-[3cqw] font-serif text-[8.5cqw] leading-[1.03] tracking-[-0.025em]">I build money apps<br />people can trust.</p>
          <a href={portfolio.cvPath} download className="mt-[3cqw] flex min-h-11 items-center justify-center gap-[2cqw] rounded-full bg-coral px-[4cqw] py-[2.5cqw] text-phone-small font-semibold text-ink transition hover:bg-[#ff896f] md:min-h-[12cqw]">
            <Icon name="download" className="size-[4.5cqw]" />Download CV
          </a>
        </section>

        <div className="grid grid-cols-2 gap-[3cqw]">
          <button onClick={() => onOpenApp("contact")} className="rounded-[6cqw] border border-white/15 bg-ink/65 p-[3.5cqw] text-left backdrop-blur-xl transition hover:bg-ink/85">
            <span className="flex items-center gap-[2cqw] text-phone-small font-bold"><span className="size-[2cqw] shrink-0 rounded-full bg-mint" />Open to work</span>
            <span className="mt-[2cqw] block text-phone-label leading-relaxed text-cream/85">Senior roles. Full-time or contract.</span>
          </button>
          <button onClick={() => onOpenApp("work")} className="rounded-[6cqw] border border-white/15 bg-ink/65 p-[3.5cqw] text-left backdrop-blur-xl transition hover:bg-ink/85">
            <span className="block text-phone-label font-semibold tracking-wider text-cream/65 uppercase">Now at</span>
            <span className="mt-[1cqw] block text-phone-small font-bold">{featuredProject.name}</span>
            <span className="mt-[1cqw] block text-phone-label text-cream/85">{featuredProject.role}.</span>
          </button>
        </div>

        <nav className="mt-auto grid grid-cols-3 gap-x-[3cqw] gap-y-[4cqw] rounded-[7cqw] border border-white/15 bg-ink/65 p-[4cqw] backdrop-blur-xl" aria-label="Explore the portfolio">
          {phoneApps.map((app) => (
            <button key={app.id} onClick={() => onOpenApp(app.id)} className="group flex min-h-11 flex-col items-center gap-[2cqw] rounded-xl text-phone-label font-semibold focus-visible:outline-mint">
              <span className={`grid size-[15cqw] place-items-center rounded-[4.5cqw] text-ink transition group-hover:-translate-y-0.5 group-active:scale-95 ${app.color}`}>
                <Icon name={app.icon} className="size-[7cqw]" />
              </span>
              {app.label}
            </button>
          ))}
        </nav>

        <nav className="flex shrink-0 items-center justify-evenly rounded-[7cqw] border border-white/15 bg-ink/75 p-[3cqw] backdrop-blur-xl" aria-label="Quick links">
          <a href={`mailto:${portfolio.email}`} className="grid size-11 place-items-center rounded-[4cqw] bg-[#e6d8ff] text-ink transition hover:-translate-y-0.5 md:size-[14cqw]" aria-label={`Email ${portfolio.name}`}>
            <Icon name="mail" className="size-[6cqw]" />
          </a>
          {github && (
            <a href={github.href} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-[4cqw] bg-[#cfe8d4] text-ink transition hover:-translate-y-0.5 md:size-[14cqw]" aria-label="GitHub (opens in a new tab)">
              <Icon name="code" className="size-[6cqw]" />
            </a>
          )}
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-[4cqw] bg-[#c5d8ff] text-ink transition hover:-translate-y-0.5 md:size-[14cqw]" aria-label="LinkedIn (opens in a new tab)">
              <Icon name="link" className="size-[6cqw]" />
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}
