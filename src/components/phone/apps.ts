import type { IconName } from "@/components/icon";

export type AppId = "about" | "work" | "stack" | "journey" | "exploring" | "contact";

interface PhoneApp {
  id: AppId;
  label: string;
  icon: IconName;
  color: string;
}

export const phoneApps: readonly PhoneApp[] = [
  { id: "about", label: "About me", icon: "user", color: "bg-[#ffcc75]" },
  { id: "work", label: "Work", icon: "briefcase", color: "bg-coral" },
  { id: "stack", label: "Stack", icon: "layers", color: "bg-mint" },
  { id: "journey", label: "Journey", icon: "journey", color: "bg-[#a6baff]" },
  { id: "exploring", label: "Exploring", icon: "compass", color: "bg-[#ff99c0]" },
  { id: "contact", label: "Contact", icon: "phone", color: "bg-[#e6d8ff]" },
];
