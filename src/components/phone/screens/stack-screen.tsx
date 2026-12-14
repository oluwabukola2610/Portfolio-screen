import { stackGroups } from "@/data/portfolio";
import { ScreenHeading } from "../screen-heading";

export function StackScreen() {
  return (
    <div>
      <ScreenHeading title="Stack" description="React Native is home base. Web and infrastructure come along when the product needs them." />
      <div className="space-y-[7cqw]">
        {stackGroups.map((group) => (
          <section key={group.title}>
            <h3 className="mb-[3cqw] text-phone-label font-bold tracking-widest text-muted uppercase">{group.title}</h3>
            <ul className="flex flex-wrap gap-[2cqw]">
              {group.tools.map((tool) => (
                <li key={tool} className={`rounded-full px-[4cqw] py-[2.5cqw] text-phone-small font-medium ${group.color}`}>{tool}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
