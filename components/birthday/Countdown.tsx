import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { celebration, countdown } from "@/config/birthday";
import { Burst } from "./Burst";
import { PrimaryButton } from "./PrimaryButton";
import { Scallop } from "./Shapes";

const TARGET_SECONDS = Date.parse(celebration.startsAt) / 1000;

function subscribeToClock(onTick: () => void) {
  const id = setInterval(onTick, 250);
  return () => clearInterval(id);
}

/**
 * Seconds left until the birthday, always worked out from the real clock.
 * null while the page is being prerendered, when there is no visitor clock.
 */
export function useSecondsLeft() {
  return useSyncExternalStore(
    subscribeToClock,
    () => Math.max(0, TARGET_SECONDS - Math.floor(Date.now() / 1000)),
    () => null,
  );
}

const TINTS = ["#fff", "#fff2f7", "#fff6ea", "#f6efff"];

export function CountdownClock({
  secondsLeft,
  size = "small",
}: {
  secondsLeft: number | null;
  size?: "small" | "large";
}) {
  const total = secondsLeft ?? 0;
  const parts = [
    { label: countdown.units.days, value: Math.floor(total / 86400) },
    { label: countdown.units.hours, value: Math.floor(total / 3600) % 24 },
    { label: countdown.units.minutes, value: Math.floor(total / 60) % 60 },
    { label: countdown.units.seconds, value: total % 60 },
  ];
  const large = size === "large";

  return (
    <div
      role="timer"
      className={
        large
          ? "grid grid-cols-2 gap-4 short:gap-3 sm:grid-cols-4 sm:gap-6"
          : "grid grid-cols-4 gap-1 sm:gap-3"
      }
    >
      {parts.map(({ label, value }, i) => (
        <div
          key={label}
          className={`relative grid place-items-center ${
            large
              ? "h-32 w-32 short:h-26 short:w-26 sm:h-36 sm:w-36"
              : "size-[min(4.9rem,20.5vw)] sm:size-24"
          }`}
        >
          <Scallop
            className="animate-spin-slow absolute inset-0 h-full w-full drop-shadow-[0_8px_14px_rgb(120_70_140/0.18)]"
            color={TINTS[i]}
          />
          <div className="relative">
            <div
              className={`relative overflow-hidden font-display leading-none ${
                large ? "h-13 w-24 text-5xl short:h-10 short:text-4xl" : "h-7 w-14 text-2xl sm:h-9 sm:text-3xl"
              }`}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={value}
                  className="absolute inset-0"
                  initial={{ y: "-100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "100%", opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {secondsLeft === null ? "--" : String(value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <div
              className={`font-medium text-mauve ${large ? "text-base" : "text-[0.8125rem] sm:text-sm"}`}
            >
              {label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Countdown({ onComplete }: { onComplete: () => void }) {
  const secondsLeft = useSecondsLeft();
  // This stage only ever mounts in the browser, after the password.
  const [canSkip] = useState(
    () =>
      !celebration.lockUntilBirthday ||
      new URLSearchParams(window.location.search).has("preview"),
  );

  return (
    <AnimatePresence mode="wait">
      {secondsLeft === 0 ? (
        <motion.section
          key="celebration"
          className="relative flex max-w-2xl flex-col items-center gap-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          <Burst mix="party" count={44} reach={330} />
          <h1 className="animate-glow font-display text-6xl leading-tight sm:text-8xl">
            {countdown.celebrationHeading}
          </h1>
          <p className="max-w-md text-xl text-balance">
            {countdown.celebrationSubtitle}
          </p>
          <PrimaryButton onClick={onComplete}>
            {countdown.celebrationButton}
          </PrimaryButton>
        </motion.section>
      ) : (
        <motion.section
          key="waiting"
          className="flex flex-col items-center gap-7 short:gap-5 sm:gap-8"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className="font-display text-[clamp(1.9rem,10vw,2.25rem)] leading-tight text-balance sm:text-6xl">
              {countdown.heading}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-balance sm:mt-4 sm:text-lg">
              {countdown.subtitle}
            </p>
          </div>
          <CountdownClock secondsLeft={secondsLeft} size="large" />
          <p className="font-medium">{countdown.timezoneNote}</p>
          {canSkip && (
            <PrimaryButton onClick={onComplete}>
              {countdown.continueLabel}
            </PrimaryButton>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
