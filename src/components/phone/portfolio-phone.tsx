"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icon";
import { AppContent } from "./app-content";
import { phoneApps, type AppId } from "./apps";
import { HomeScreen } from "./home-screen";
import { LockScreen } from "./lock-screen";
import { Wallpaper } from "./wallpaper";

type Screen = "locked" | "home" | AppId;

const REFERENCE_TIMESTAMP = Date.UTC(2026, 11, 13, 19, 3);

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Africa/Lagos",
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Africa/Lagos",
});

export function PortfolioPhone() {
  const [screen, setScreen] = useState<Screen>("locked");
  const [timestamp, setTimestamp] = useState(REFERENCE_TIMESTAMP);
  const phoneRef = useRef<HTMLElement>(null);
  const previousScreen = useRef<Screen>("locked");
  const isLocked = screen === "locked";
  const isAppOpen = screen !== "locked" && screen !== "home";
  const activeApp = phoneApps.find((app) => app.id === screen);
  const time = timeFormatter.format(timestamp);
  const date = dateFormatter.format(timestamp).replace(",", "");

  useEffect(() => {
    const updateClock = () => setTimestamp(Date.now());
    const frame = window.requestAnimationFrame(updateClock);
    const interval = window.setInterval(updateClock, 1_000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (previousScreen.current === screen) return;
    previousScreen.current = screen;

    const target = phoneRef.current?.querySelector<HTMLElement>(
      isLocked ? "[aria-label='Unlock Rhoy’s portfolio']" : "[data-screen-heading]",
    );
    target?.focus({ preventScroll: true });
  }, [screen, isLocked]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || isLocked) return;
    event.preventDefault();
    setScreen(isAppOpen ? "home" : "locked");
  }

  return (
    <section
      ref={phoneRef}
      className="relative isolate w-full [container-type:inline-size] md:aspect-[310/650] md:w-[310px] xl:w-[340px]"
      aria-label="Rhoy’s interactive portfolio phone"
      onKeyDown={handleKeyDown}
    >
      <div className="pointer-events-none absolute top-[9%] -right-[41%] -z-10 hidden aspect-square w-[128%] rounded-full bg-coral md:block" aria-hidden="true" />

      <div className="relative h-svh w-full overflow-hidden bg-phone md:h-full md:rounded-[14.5cqw] md:border-[2.3cqw] md:border-[#110b1d] md:shadow-[0_28px_55px_-8px_#20113152]">
        <Wallpaper />
        <div className="pointer-events-none absolute top-[2.6cqw] left-1/2 z-30 h-[7.8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />

        {!isLocked && (
          <div className={`relative z-10 flex h-[16cqw] items-start justify-between px-[7cqw] pt-[5cqw] text-[3.3cqw] font-semibold ${isAppOpen ? "bg-cream text-ink" : "text-cream"}`} aria-hidden="true">
            <span>{time}</span>
            <span className="flex items-center gap-[1.5cqw]">
              <svg viewBox="0 0 18 14" className="h-[3cqw] w-[4cqw] fill-current"><path d="M1 10h3v4H1zm4-3h3v7H5zm4-3h3v10H9zm4-3h3v13h-3z" /></svg>
              <span className="relative block h-[3cqw] w-[6cqw] rounded-[0.8cqw] border border-current p-[0.4cqw] after:absolute after:top-1/2 after:-right-[1cqw] after:h-[1.2cqw] after:w-[0.6cqw] after:-translate-y-1/2 after:rounded-full after:bg-current"><span className="block size-full rounded-[0.3cqw] bg-current" /></span>
            </span>
          </div>
        )}

        <div className={`relative ${isLocked ? "h-full" : "h-[calc(100%-16cqw)]"}`}>
          {isLocked && (
            <LockScreen
              time={time}
              date={date}
              onUnlock={() => setScreen("home")}
              onOpenWork={() => setScreen("work")}
              onOpenContact={() => setScreen("contact")}
            />
          )}

          {screen === "home" && <HomeScreen onOpenApp={setScreen} onLock={() => setScreen("locked")} />}

          {isAppOpen && (
            <div key={screen} className="relative flex h-full animate-screen-in flex-col bg-cream text-ink">
              <div className="flex shrink-0 items-center justify-between border-b border-ink/10 px-[6cqw] pt-[1cqw] pb-[3cqw]">
                <button onClick={() => setScreen("home")} className="-ml-[2cqw] inline-flex min-h-[12cqw] items-center gap-[1.5cqw] rounded-full px-[2cqw] text-[3.8cqw] font-medium text-orange transition hover:bg-orange/5" aria-label="Back to home screen">
                  <Icon name="arrowLeft" className="size-[5cqw]" />Home
                </button>
                <span className="text-[3.4cqw] font-semibold">{activeApp?.label}</span>
              </div>
              <div className="phone-scroll min-h-0 flex-1 overflow-y-auto px-[7cqw] pt-[6cqw] pb-[12cqw]">
                <AppContent app={screen} onOpenContact={() => setScreen("contact")} />
              </div>
            </div>
          )}
        </div>

        {!isLocked && (
          <button onClick={() => setScreen("home")} className="absolute bottom-0 left-1/2 z-20 grid h-[7cqw] w-[40cqw] -translate-x-1/2 place-items-center rounded-full" aria-label="Go to home screen">
            <span className={`h-[1.2cqw] w-[30cqw] rounded-full ${isAppOpen ? "bg-ink/65" : "bg-cream/70"}`} />
          </button>
        )}
      </div>

      <p className="sr-only" role="status">{isLocked ? "Phone locked. Slide or tap to unlock." : screen === "home" ? "Portfolio home screen." : `${activeApp?.label} is open.`}</p>
    </section>
  );
}
