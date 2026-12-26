import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bestFriend } from "@/config/birthday";
import { Burst } from "./Burst";
import { PrimaryButton } from "./PrimaryButton";

type Point = { x: number; y: number };
type Box = Point & { width: number; height: number };

const DODGE_SECONDS = 0.28;
/** How close the mouse gets before NO runs away, in px. */
const SHY_DISTANCE = 60;
/** Shortest jump NO may make, so it never just shuffles in a corner, in px. */
const MIN_HOP = 80;
/** How finely the area is searched for a place to hide. */
const GRID_STEPS = 12;
/** Space always kept between NO and YES, in px. */
const YES_MARGIN = 14;

const boxOf = (el: HTMLElement): Box => ({
  x: el.offsetLeft,
  y: el.offsetTop,
  width: el.offsetWidth,
  height: el.offsetHeight,
});

const touches = (a: Box, b: Box, margin: number) =>
  a.x < b.x + b.width + margin &&
  a.x + a.width + margin > b.x &&
  a.y < b.y + b.height + margin &&
  a.y + a.height + margin > b.y;

/** Whether sliding NO in a straight line would brush against YES on the way. */
function pathIsClear(from: Point, to: Point, no: Box, yes: Box) {
  for (let t = 0; t <= 1; t += 0.05) {
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    if (touches({ ...no, x, y }, yes, YES_MARGIN)) return false;
  }
  return true;
}

function Question({ onYes }: { onYes: () => void }) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const lastDodge = useRef(0);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);

  /** Moves NO to a clear spot far from the pointer (arena coordinates). */
  function dodge(pointer: Point, now: number) {
    const arena = arenaRef.current;
    if (!arena || !yesRef.current || !noRef.current) return;
    if (now - lastDodge.current < DODGE_SECONDS * 1000) return;

    const yes = boxOf(yesRef.current);
    const home = boxOf(noRef.current);
    const from = { x: home.x + offset.x, y: home.y + offset.y };
    const maxX = arena.clientWidth - home.width;
    const maxY = arena.clientHeight - home.height;

    // Scan the whole area, including straight across and straight up or down
    // from here: on a small phone those can be the only ways past YES.
    const steps = Array.from({ length: GRID_STEPS + 1 }, (_, i) => i / GRID_STEPS);
    const xs = [from.x, ...steps.map((step) => step * maxX)];
    const ys = [from.y, ...steps.map((step) => step * maxY)];
    const fromPointer = (spot: Point) =>
      Math.hypot(
        spot.x + home.width / 2 - pointer.x,
        spot.y + home.height / 2 - pointer.y,
      );
    const spots = xs
      .flatMap((x) => ys.map((y) => ({ x, y })))
      .filter(
        (spot) =>
          Math.hypot(spot.x - from.x, spot.y - from.y) >= MIN_HOP &&
          pathIsClear(from, spot, home, yes),
      )
      .sort((a, b) => fromPointer(b) - fromPointer(a));
    if (spots.length === 0) return;

    // Any of the furthest few will do, which keeps NO unpredictable.
    const best = spots[Math.floor(Math.random() * Math.ceil(spots.length / 4))];

    lastDodge.current = now;
    setOffset({ x: best.x - home.x, y: best.y - home.y });
    setDodges((count) => count + 1);
  }

  function pointerIn(event: { clientX: number; clientY: number }): Point {
    const rect = arenaRef.current!.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !noRef.current) return;
    const rect = noRef.current.getBoundingClientRect();
    const gapX = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
    const gapY = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
    if (Math.hypot(gapX, gapY) < SHY_DISTANCE) dodge(pointerIn(event), event.timeStamp);
  }

  return (
    <motion.section
      className="w-full max-w-2xl"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="font-display text-[clamp(1.6rem,8vw,1.875rem)] leading-tight text-balance sm:text-5xl">
        {bestFriend.heading}
      </h1>
      <p className="mt-3 text-[1.375rem] leading-snug font-medium text-balance sm:mt-5 sm:text-3xl">
        {bestFriend.question}
      </p>

      <div
        ref={arenaRef}
        onPointerMove={handlePointerMove}
        className="relative mt-3 flex h-72 short:h-60 sm:mt-4 sm:h-80 w-full items-center justify-center gap-6 sm:gap-10"
      >
        <motion.button
          ref={yesRef}
          type="button"
          onClick={onYes}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="animate-halo z-10 h-16 rounded-full bg-rose px-8 text-xl font-bold text-white hover:bg-rose-deep sm:px-11"
        >
          {bestFriend.yesLabel}
        </motion.button>
        <motion.button
          ref={noRef}
          type="button"
          onClick={(event) => dodge(pointerIn(event), event.timeStamp)}
          initial={false}
          animate={offset}
          transition={{ duration: DODGE_SECONDS, ease: "easeOut" }}
          className="h-14 rounded-full border-2 border-lilac bg-white px-6 text-lg font-bold"
        >
          {bestFriend.noLabel}
        </motion.button>
      </div>

      <p role="status" className="min-h-8 font-hand text-2xl">
        {dodges > 0 &&
          bestFriend.dodgeMessages[(dodges - 1) % bestFriend.dodgeMessages.length]}
      </p>
    </motion.section>
  );
}

export function BestFriendQuestion({ onComplete }: { onComplete: () => void }) {
  const [accepted, setAccepted] = useState(false);

  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      {accepted ? (
        <motion.section
          key="message"
          className="relative flex w-full max-w-2xl flex-col items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Burst mix="hearts" count={46} reach={340} />
          <h1 className="font-display text-[clamp(1.75rem,9vw,2.25rem)] leading-tight text-balance sm:text-6xl">
            {bestFriend.acceptedHeading}
          </h1>
          <div className="mt-5 space-y-3 rounded-[2rem] bg-white/75 p-5 text-[1.0625rem] leading-relaxed sm:mt-8 sm:space-y-4 shadow-[0_24px_60px_-24px_rgb(110_60_140/0.45)] sm:p-10 sm:text-xl sm:leading-relaxed">
            {bestFriend.acceptedMessage.map((paragraph, i) => (
              <motion.p
                key={i}
                className="last:font-display last:text-rose-deep"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.7, duration: 0.8 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
          <PrimaryButton className="mt-6 sm:mt-9" onClick={onComplete}>
            {bestFriend.button}
          </PrimaryButton>
        </motion.section>
      ) : (
        <Question key="question" onYes={() => setAccepted(true)} />
      )}
    </AnimatePresence>
  );
}
