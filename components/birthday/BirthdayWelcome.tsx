import { useState } from "react";
import { motion } from "framer-motion";
import { welcome } from "@/config/birthday";
import { Burst } from "./Burst";
import { Cake } from "./Cake";
import { PrimaryButton } from "./PrimaryButton";

export function BirthdayWelcome({ onComplete }: { onComplete: () => void }) {
  const [lit, setLit] = useState(true);

  return (
    <section className="flex w-full max-w-5xl flex-col items-center gap-5 short:gap-3 sm:gap-8 lg:flex-row-reverse lg:gap-14 lg:text-left">
      <motion.div
        className="flex shrink-0 flex-col items-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 13, delay: 0.3 }}
      >
        <button
          type="button"
          aria-label={welcome.candlesLabel}
          disabled={!lit}
          onClick={() => setLit(false)}
          className="relative rounded-[2.5rem] disabled:cursor-default"
        >
          <Cake lit={lit} />
          {!lit && <Burst mix="party" count={34} reach={230} />}
        </button>
        <p role="status" className="mt-2 font-hand text-xl short:mt-1 sm:mt-3">
          {lit ? welcome.candlesPrompt : welcome.candlesDone}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
      >
        <h1 className="animate-glow font-display text-[clamp(1.6rem,8.4vw,2.2rem)] leading-[1.12] text-balance sm:text-6xl lg:text-7xl">
          {welcome.heading}
        </h1>
        <p className="mt-3 font-display text-xl text-rose-deep short:mt-2 short:text-lg sm:mt-4 sm:text-2xl">
          {welcome.subtitle}
        </p>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed short:mt-2 short:leading-normal sm:mt-4 sm:text-lg lg:mx-0">
          {welcome.message}
        </p>
        <PrimaryButton className="mt-6 short:mt-4 sm:mt-8" onClick={onComplete}>
          {welcome.button}
        </PrimaryButton>
      </motion.div>
    </section>
  );
}
