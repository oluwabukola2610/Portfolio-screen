import { Icon, type IconName } from "@/components/icon";
import { featuredProject, portfolio } from "@/data/portfolio";
import { UnlockControl } from "./unlock-control";

interface NotificationProps {
  source: string;
  title: string;
  description: string;
  icon: IconName;
  iconColor: string;
  onClick: () => void;
}

function NotificationCard({ source, title, description, icon, iconColor, onClick }: NotificationProps) {
  return (
    <button
      className="flex w-full items-start gap-[3cqw] rounded-[6cqw] border border-white/15 bg-ink/65 p-[4cqw] text-left text-cream shadow-[inset_0_1px_0_#ffffff08] backdrop-blur-xl transition hover:bg-ink/85 focus-visible:outline-mint"
      onClick={onClick}
    >
      <span className={`mt-px grid size-[10cqw] shrink-0 place-items-center rounded-[3cqw] text-ink ${iconColor}`}>
        <Icon name={icon} className="size-[6cqw]" />
      </span>
      <span className="block min-w-0 flex-1">
        <span className="mb-[0.8cqw] flex justify-between gap-2 text-[3cqw] leading-none font-medium tracking-[0.04em] text-cream/75 uppercase">
          <span>{source}</span>
          <span className="font-normal normal-case">now</span>
        </span>
        <strong className="block text-[4.1cqw] leading-[1.2] font-bold tracking-[-0.02em]">{title}</strong>
        <span className="mt-[0.9cqw] block text-[3.8cqw] leading-[1.25] tracking-[-0.035em] text-cream/90">{description}</span>
      </span>
    </button>
  );
}

interface LockScreenProps {
  time: string;
  date: string;
  onUnlock: () => void;
  onOpenWork: () => void;
  onOpenContact: () => void;
}

export function LockScreen({ time, date, onUnlock, onOpenWork, onOpenContact }: LockScreenProps) {
  return (
    <div className="relative flex h-full animate-screen-in flex-col justify-between px-[5cqw] pt-[16cqw] pb-[7cqw] text-cream">
      <div className="text-center">
        <p className="text-[4.6cqw] leading-tight font-medium tracking-[-0.035em]">{date}</p>
        <p className="mt-[1cqw] font-serif text-[32cqw] leading-[0.95] tracking-[-0.045em] tabular-nums">{time}</p>
      </div>

      <div>
        <div className="grid gap-[3.2cqw]" aria-label="Portfolio highlights">
          <NotificationCard
            source={featuredProject.name}
            title={featuredProject.role}
            description={featuredProject.description}
            icon="layers"
            iconColor="bg-coral"
            onClick={onOpenWork}
          />
          <NotificationCard
            source="Availability"
            title="Open to opportunities"
            description={portfolio.availability}
            icon="check"
            iconColor="bg-mint"
            onClick={onOpenContact}
          />
        </div>

        <UnlockControl onUnlock={onUnlock} />
      </div>
    </div>
  );
}
