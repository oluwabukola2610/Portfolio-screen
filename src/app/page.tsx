import { Icon } from "@/components/icon";
import { PortfolioPhone } from "@/components/phone/portfolio-phone";
import { SocialLinks } from "@/components/social-links";
import { portfolio } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <main className="grid min-h-svh place-items-center overflow-clip md:py-[42px]">
      <div className="grid w-full items-center md:w-[calc(100%-64px)] md:max-w-[1120px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 min-[960px]:w-[78%] min-[960px]:gap-[clamp(48px,8vw,120px)]">
        <section className="relative z-10 hidden pb-1 md:block" aria-labelledby="introduction-heading">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-xs leading-none font-medium text-cream lg:text-[11px] xl:text-xs">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
            Open to opportunities
          </span>

          <h1 id="introduction-heading" className="mt-6 font-serif text-[clamp(64px,15vw,82px)] leading-[0.95] tracking-[-0.045em] md:text-[clamp(58px,8.25vw,108px)]">
            <span className="block whitespace-nowrap">Hi, I’m {portfolio.name}.</span>
            <em className="block font-normal text-orange">
              {portfolio.headline.map((line) => <span key={line} className="block">{line}</span>)}
            </em>
          </h1>

          <p className="mt-7 mb-[22px] max-w-[370px] text-base leading-[1.6] tracking-[-0.025em] text-muted md:text-sm xl:max-w-[405px] xl:text-base">
            {portfolio.introduction}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-xs font-bold text-cream transition hover:-translate-y-0.5 hover:bg-[#3c2454] xl:text-[13px]" href={portfolio.cvPath} download>
              <Icon name="download" size={15} />
              Download CV
            </a>
            <span className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.075em] uppercase md:hidden lg:inline-flex lg:text-[11px] xl:text-xs">
              tap to explore
              <Icon name="arrowRight" className="h-5 w-8 max-md:rotate-45" />
            </span>
          </div>

          <div className="mt-6"><SocialLinks /></div>
        </section>

        <h1 className="sr-only md:hidden">{portfolio.name} — mobile and frontend engineer</h1>

        <PortfolioPhone />
      </div>
    </main>
  );
}
