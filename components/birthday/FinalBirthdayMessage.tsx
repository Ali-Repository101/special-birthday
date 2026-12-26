import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { finalMessage } from "@/config/birthday";
import { PrimaryButton } from "./PrimaryButton";

const FIRST_LINE_DELAY = 1.4;
const LINE_GAP = 1.1;

export function FinalBirthdayMessage({ onReplay }: { onReplay: () => void }) {
  const endDelay = FIRST_LINE_DELAY + finalMessage.paragraphs.length * LINE_GAP;

  return (
    <section className="flex w-full max-w-3xl flex-col items-center">
      <motion.h1
        className="animate-glow font-display text-[clamp(1.75rem,9vw,2.5rem)] leading-[1.12] text-balance sm:text-6xl lg:text-7xl"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        {finalMessage.heading}
      </motion.h1>

      <div className="mt-5 max-w-2xl space-y-3 text-[1.0625rem] leading-relaxed sm:mt-8 sm:space-y-4 font-medium text-pretty sm:text-xl sm:leading-relaxed">
        {finalMessage.paragraphs.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: FIRST_LINE_DELAY + i * LINE_GAP, duration: 1 }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.div
        className="mt-6 sm:mt-9"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: endDelay, duration: 1.2 }}
      >
        <p className="font-hand text-[1.375rem] text-balance sm:text-3xl">{finalMessage.signOff}</p>
        <PrimaryButton className="mt-5 sm:mt-7" onClick={onReplay}>
          <RotateCcw size={20} aria-hidden="true" />
          {finalMessage.replayButton}
        </PrimaryButton>
      </motion.div>
    </section>
  );
}
