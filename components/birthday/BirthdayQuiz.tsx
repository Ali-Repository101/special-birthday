import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { quiz, quizQuestions } from "@/config/birthday";
import { Burst } from "./Burst";
import { PrimaryButton } from "./PrimaryButton";
import { Blossom } from "./Shapes";

const PRAISE_MS = 1800;

export function BirthdayQuiz({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [wrongPicks, setWrongPicks] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);

  const total = quizQuestions.length;
  const current = quizQuestions.at(index);
  const answered = index + (solved ? 1 : 0);

  useEffect(() => {
    if (!solved) return;
    const id = setTimeout(() => {
      setIndex((i) => i + 1);
      setWrongPicks([]);
      setSolved(false);
    }, PRAISE_MS);
    return () => clearTimeout(id);
  }, [solved]);

  function pick(option: string) {
    if (!current || solved) return;
    if (option === current.answer) setSolved(true);
    else setWrongPicks((picks) => [...picks.filter((p) => p !== option), option]);
  }

  if (!current) {
    return (
      <motion.section
        className="relative flex max-w-2xl flex-col items-center gap-6"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 130, damping: 14 }}
      >
        <Burst mix="party" count={40} reach={300} />
        <div className="flex items-end" aria-hidden="true">
          <Blossom className="h-14 w-14 -rotate-12" color="#e0c4fa" />
          <Blossom className="-mx-2 mb-3 h-20 w-20" />
          <Blossom className="h-14 w-14 rotate-12" color="#ffc7a8" />
        </div>
        <h1 className="font-display text-4xl leading-tight text-balance sm:text-6xl">
          {quiz.completeHeading}
        </h1>
        <p className="text-xl">{quiz.completeSubtitle}</p>
        <PrimaryButton onClick={onComplete}>{quiz.completeButton}</PrimaryButton>
      </motion.section>
    );
  }

  const feedback = solved
    ? current.praise
    : wrongPicks.length > 0
      ? quiz.wrongMessages[(wrongPicks.length - 1) % quiz.wrongMessages.length]
      : "";

  return (
    <section className="w-full max-w-2xl">
      <h1 className="font-display text-[clamp(1.5rem,7.4vw,1.875rem)] leading-tight text-balance sm:text-5xl">
        {quiz.heading}
      </h1>
      {/* Phones only need the instruction once; the space goes to the answers. */}
      <p className={`mt-2 text-balance sm:mt-3 sm:text-lg ${index > 0 ? "max-sm:hidden" : ""}`}>
        {quiz.subtitle}
      </p>

      <div className="mx-auto mt-5 flex sm:mt-8 max-w-md items-center gap-4">
        <div
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
          className="h-3 flex-1 overflow-hidden rounded-full bg-white/80"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#b99af0] to-[#ff7fab]"
            initial={{ width: "0%" }}
            animate={{ width: `${(answered / total) * 100}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </div>
        <span className="font-display text-xl">
          {index + 1}/{total}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="relative mt-5 sm:mt-8"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.35 }}
        >
          <h2 id="quiz-question" className="font-display text-[clamp(1.25rem,6.4vw,1.5rem)] leading-tight text-balance sm:text-3xl">
            {current.question}
          </h2>
          <div
            role="group"
            aria-labelledby="quiz-question"
            className={`mt-4 grid gap-3 sm:mt-6 sm:gap-4 ${
              current.options.length === 4 ? "grid-cols-2" : "sm:grid-cols-3"
            }`}
          >
            {current.options.map((option) => {
              const isWrong = wrongPicks.includes(option);
              const isRight = solved && option === current.answer;
              return (
                <motion.button
                  key={option}
                  type="button"
                  onClick={() => pick(option)}
                  animate={
                    isRight
                      ? { scale: [1, 1.08, 1.03], x: 0 }
                      : isWrong
                        ? { x: [0, -9, 8, -5, 0] }
                        : { scale: 1, x: 0 }
                  }
                  transition={{ duration: 0.45 }}
                  className={`relative flex min-h-18 items-center short:min-h-15 justify-center gap-3 rounded-3xl border-2 px-3 py-2 text-lg font-semibold shadow-[0_14px_30px_-18px_rgb(150_70_110/0.6)] transition-colors sm:min-h-32 sm:flex-col sm:py-4 ${
                    isRight
                      ? "z-10 border-rose bg-blush"
                      : isWrong
                        ? "border-dashed border-lilac bg-white/45 text-mauve"
                        : "border-white bg-white/85 hover:border-petal hover:bg-white"
                  }`}
                >
                  <Blossom
                    className={`h-8 w-8 shrink-0 transition-transform duration-500 sm:h-10 sm:w-10 ${
                      isRight ? "rotate-180 scale-125" : isWrong ? "scale-75" : ""
                    }`}
                    color={isRight ? "#ff7fab" : isWrong ? "#ddd0e6" : "#ffd0e0"}
                  />
                  <span className="min-w-0 break-words">{option}</span>
                  {isRight && <Burst mix="sparkles" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <p
        role="status"
        className="mt-3 flex min-h-12 items-center justify-center text-balance sm:mt-5 sm:min-h-14 sm:text-lg font-semibold text-rose-deep"
      >
        {feedback}
      </p>
    </section>
  );
}
