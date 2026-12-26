"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Backdrop, type Stage } from "./Backdrop";
import { BestFriendQuestion } from "./BestFriendQuestion";
import { BirthdayQuiz } from "./BirthdayQuiz";
import { BirthdayWelcome } from "./BirthdayWelcome";
import { Countdown } from "./Countdown";
import { FinalBirthdayMessage } from "./FinalBirthdayMessage";
import { FlowerShower } from "./FlowerShower";
import { MemoryGallery } from "./MemoryGallery";
import { MusicPlayer } from "./MusicPlayer";
import { PasswordGate } from "./PasswordGate";

const STAGES_WITH_MUSIC: Stage[] = ["welcome", "memories", "friends", "final"];

/** Fades a stage in and out, and starts it at the top of the page. */
function StageFrame({ children, takeFocus }: { children: ReactNode; takeFocus: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!takeFocus) return;
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [takeFocus]);

  return (
    <motion.main
      ref={ref}
      tabIndex={-1}
      className="flex min-h-dvh w-full flex-col items-center justify-center overflow-x-clip px-5 py-20 text-center outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.main>
  );
}

export function BirthdayExperience() {
  const [stage, setStage] = useState<Stage>("password");
  const [hasMoved, setHasMoved] = useState(false);

  const goTo = (next: Stage) => () => {
    setHasMoved(true);
    setStage(next);
  };

  const screens: Record<Stage, ReactNode> = {
    password: <PasswordGate onUnlock={goTo("countdown")} onAdminUnlock={goTo("quiz")} />,
    countdown: <Countdown onComplete={goTo("quiz")} />,
    quiz: <BirthdayQuiz onComplete={goTo("flowers")} />,
    flowers: <FlowerShower onComplete={goTo("welcome")} />,
    welcome: <BirthdayWelcome onComplete={goTo("memories")} />,
    memories: <MemoryGallery onComplete={goTo("friends")} />,
    friends: <BestFriendQuestion onComplete={goTo("final")} />,
    final: <FinalBirthdayMessage onReplay={goTo("password")} />,
  };

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop stage={stage} />
      {STAGES_WITH_MUSIC.includes(stage) && <MusicPlayer />}
      <AnimatePresence mode="wait">
        <StageFrame key={stage} takeFocus={hasMoved}>
          {screens[stage]}
        </StageFrame>
      </AnimatePresence>
    </MotionConfig>
  );
}
