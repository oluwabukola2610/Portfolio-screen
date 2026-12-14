import { useState } from "react";
import { Icon } from "@/components/icon";
import { SocialLinks } from "@/components/social-links";
import { portfolio } from "@/data/portfolio";
import { ScreenHeading } from "../screen-heading";

export function ContactScreen() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyPortfolioLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div>
      <ScreenHeading title="Contact" />
      <h3 className="font-serif text-[11cqw] leading-none tracking-tight text-orange italic">Got something<br />to ship?</h3>
      <p className="mt-[6cqw] text-phone-body leading-relaxed text-muted">I’m open to senior mobile engineering roles, full-time or contract, and conversations about other directions in tech. Say hello.</p>

      <div className="mt-[6cqw] grid gap-[3cqw]">
        <a href={portfolio.cvPath} download className="flex min-h-11 items-center justify-center gap-[3cqw] rounded-full bg-coral px-[4cqw] py-[3cqw] text-phone-small font-semibold text-ink transition hover:bg-[#ff896f]">
          <Icon name="download" className="size-[5cqw]" />Download CV
        </a>
        <SocialLinks variant="buttons" />
      </div>

      <div className="mt-[6cqw] border-t border-ink/10 pt-[4cqw]">
        <button onClick={copyPortfolioLink} className="flex min-h-11 w-full items-center justify-center gap-[2cqw] rounded-full px-[4cqw] text-phone-small font-medium text-muted transition hover:bg-ink/5 hover:text-ink">
          <Icon name={copyStatus === "copied" ? "check" : "link"} className="size-[5cqw]" />
          {copyStatus === "copied" ? "Link copied" : "Share my portfolio"}
        </button>
        <p className="mt-[2cqw] text-center text-phone-small text-muted" role="status">
          {copyStatus === "copied" && "Ready to pass along. Thank you!"}
          {copyStatus === "error" && "Copy the link from your address bar to share."}
        </p>
      </div>
    </div>
  );
}
