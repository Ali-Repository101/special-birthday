import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { flowerShower } from "@/config/birthday";
import { PrimaryButton } from "./PrimaryButton";

const OPENING_MS = 4800;

/** The falling petals themselves are the "flowers" scene in Backdrop.tsx. */
export function FlowerShower({ onComplete }: { onComplete: () => void }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setRevealed(true), OPENING_MS);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="relative w-full max-w-4xl" aria-live="polite">
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-80 w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-3xl"
      />
      <AnimatePresence mode="wait">
        {revealed ? (
          <motion.div key="birthday">
            <motion.h1
              className="animate-glow font-display text-[clamp(2.4rem,12.5vw,3.25rem)] leading-tight text-balance sm:text-7xl lg:text-8xl"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              {flowerShower.heading}
            </motion.h1>
            <motion.p
              className="mt-6 text-xl sm:text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              {flowerShower.subtitle}
            </motion.p>
            <motion.div
              className="mt-9"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.8 }}
            >
              <PrimaryButton onClick={onComplete}>{flowerShower.button}</PrimaryButton>
            </motion.div>
          </motion.div>
        ) : (
          <motion.p
            key="opening"
            className="font-display text-3xl leading-snug text-balance sm:text-5xl"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            {flowerShower.opening.split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 + i * 0.35, duration: 0.9 }}
              >
                {word}{" "}
              </motion.span>
            ))}
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
