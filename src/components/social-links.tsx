import { portfolio } from "@/data/portfolio";

export function SocialLinks({ variant = "inline" }: { variant?: "inline" | "buttons" }) {
  const isButtonList = variant === "buttons";

  return (
    <nav className={isButtonList ? "grid gap-[3cqw]" : "flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted"} aria-label="Social profiles">
      {portfolio.socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={isButtonList
            ? "flex min-h-11 items-center justify-center rounded-full border border-ink/20 px-4 py-3 text-phone-small font-semibold transition hover:border-orange hover:bg-orange/5 hover:text-orange"
            : "py-1 font-medium underline decoration-ink/25 underline-offset-4 transition hover:text-orange"}
        >
          {link.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </nav>
  );
}
