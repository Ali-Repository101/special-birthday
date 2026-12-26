import { useEffect, useState, type FormEvent } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { adminCode, passwordGate, passwordQuestions } from "@/config/birthday";
import { Burst } from "./Burst";
import { CountdownClock, useSecondsLeft } from "./Countdown";
import { HeartLock } from "./HeartLock";
import { PrimaryButton } from "./PrimaryButton";

const UNLOCK_MS = 1900;

const normalise = (text: string) => text.trim().toLowerCase();

type PasswordGateProps = {
  onUnlock: () => void;
  /** Called instead of onUnlock when the admin code is typed. */
  onAdminUnlock: () => void;
};

export function PasswordGate({ onUnlock, onAdminUnlock }: PasswordGateProps) {
  const [step, setStep] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [misses, setMisses] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const card = useAnimationControls();
  const secondsLeft = useSecondsLeft();
  const { question, hint, placeholder, acceptedAnswers } = passwordQuestions[step];

  useEffect(() => {
    if (!unlocked) return;
    const id = setTimeout(onUnlock, UNLOCK_MS);
    return () => clearTimeout(id);
    // The timer belongs to the moment of unlocking, not to each new callback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (unlocked) return;

    if (adminCode !== "" && normalise(guess) === normalise(adminCode)) {
      onAdminUnlock();
      return;
    }

    if (acceptedAnswers.some((answer) => normalise(answer) === normalise(guess))) {
      setMessage("");
      if (step + 1 < passwordQuestions.length) {
        setStep(step + 1);
        setGuess("");
      } else {
        setUnlocked(true);
      }
      return;
    }

    if (normalise(guess) === "") {
      setMessage(passwordGate.emptyMessage);
    } else {
      setMessage(passwordGate.wrongMessages[misses % passwordGate.wrongMessages.length]);
      setMisses(misses + 1);
    }
    void card.start({
      x: [0, -12, 11, -8, 6, 0],
      rotate: [0, -1.5, 1.5, -1, 0.5, 0],
      transition: { duration: 0.5 },
    });
  }

  return (
    <section className="flex w-full max-w-xl flex-col items-center">
      <div className="relative">
        <HeartLock open={unlocked} />
        {unlocked && <Burst mix="sparkles" count={30} reach={210} />}
      </div>

      <h1 className="mt-5 font-display text-[2.1rem] leading-[1.15] text-balance sm:text-5xl">
        {passwordGate.heading}
      </h1>
      <p className="mt-3 text-lg text-balance">{passwordGate.subtitle}</p>

      <motion.form
        animate={card}
        onSubmit={handleSubmit}
        className="mt-7 w-full max-w-md rounded-[2rem] bg-white/75 p-6 shadow-[0_24px_60px_-24px_rgb(110_60_140/0.45)] backdrop-blur-md sm:p-8"
      >
        <label htmlFor="secret" className="block font-display text-2xl">
          {question}
        </label>
        <p id="secret-hint" className="mt-1.5 text-mauve">
          {hint}
        </p>
        <input
          id="secret"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          placeholder={placeholder}
          readOnly={unlocked}
          autoComplete="off"
          autoCapitalize="words"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-invalid={message !== ""}
          aria-describedby="secret-hint secret-message"
          className="mt-5 h-13 w-full rounded-2xl border-2 border-lilac bg-white px-4 text-center text-lg placeholder:text-mauve/80 focus:border-rose focus:outline-none"
        />
        <p
          id="secret-message"
          role="status"
          className="flex min-h-12 items-center justify-center py-2 font-medium text-rose-deep"
        >
          {unlocked ? passwordGate.successMessage : message}
        </p>
        <PrimaryButton type="submit" className="w-full">
          {passwordGate.submitLabel}
        </PrimaryButton>
      </motion.form>

      <div className="mt-8">
        {secondsLeft === 0 ? (
          <div className="relative">
            <Burst mix="party" />
            <p className="animate-glow font-display text-2xl">
              {passwordGate.birthdayLabel}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-3 font-medium">{passwordGate.countdownLabel}</p>
            <CountdownClock secondsLeft={secondsLeft} />
          </>
        )}
      </div>
    </section>
  );
}
