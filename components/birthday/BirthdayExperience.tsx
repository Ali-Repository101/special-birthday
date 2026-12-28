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
type StageFrameProps = {
  children: ReactNode;
  takeFocus: boolean;
  hasMusic: boolean;
};

function StageFrame({ children, takeFocus, hasMusic }: StageFrameProps) {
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
      className={`stage ${hasMusic ? "stage-with-music" : ""} flex min-h-svh w-full flex-col items-center justify-center overflow-x-clip text-center outline-none`}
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
  const [videoActive, setVideoActive] = useState(false);

  const hasMusic = STAGES_WITH_MUSIC.includes(stage);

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
    memories: <MemoryGallery onComplete={goTo("friends")} onVideoActive={setVideoActive} />,
    friends: <BestFriendQuestion onComplete={goTo("final")} />,
    final: <FinalBirthdayMessage onReplay={goTo("password")} />,
  };

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop stage={stage} />
      {hasMusic && <MusicPlayer hushed={videoActive} />}
      <AnimatePresence mode="wait">
        <StageFrame key={stage} takeFocus={hasMoved} hasMusic={hasMusic}>
          {screens[stage]}
        </StageFrame>
      </AnimatePresence>
    </MotionConfig>
  );
}
