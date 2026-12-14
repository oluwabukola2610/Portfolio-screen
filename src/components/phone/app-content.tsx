import type { AppId } from "./apps";
import { AboutScreen } from "./screens/about-screen";
import { ContactScreen } from "./screens/contact-screen";
import { ExploringScreen } from "./screens/exploring-screen";
import { JourneyScreen } from "./screens/journey-screen";
import { StackScreen } from "./screens/stack-screen";
import { WorkScreen } from "./screens/work-screen";

interface AppContentProps {
  app: AppId;
  onOpenContact: () => void;
}

export function AppContent({ app, onOpenContact }: AppContentProps) {
  switch (app) {
    case "about":
      return <AboutScreen />;
    case "work":
      return <WorkScreen />;
    case "stack":
      return <StackScreen />;
    case "journey":
      return <JourneyScreen />;
    case "exploring":
      return <ExploringScreen onOpenContact={onOpenContact} />;
    case "contact":
      return <ContactScreen />;
  }
}
