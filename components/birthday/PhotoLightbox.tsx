import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { memories } from "@/config/birthday";
import { MemoryPhoto } from "./MemoryPhoto";

const SWIPE_PX = 60;

const roundButton =
  "grid h-12 w-12 place-items-center rounded-full bg-white text-plum shadow-lg transition-colors hover:bg-blush";

type PhotoLightboxProps = {
  startIndex: number;
  /** Width divided by height, by photo URL. Unknown photos open square. */
  shapes: Record<string, number>;
  onClose: () => void;
};

export function PhotoLightbox({ startIndex, shapes, onClose }: PhotoLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const [direction, setDirection] = useState(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const memory = memories[index];
  const shape = shapes[memory.src] ?? 1;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  function move(step: 1 | -1) {
    setDirection(step);
    setIndex((i) => (i + step + memories.length) % memories.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
    if (event.key !== "Tab") return;

    // Keep Tab inside the preview while it is open.
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    const position = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next = event.shiftKey
      ? position <= 0 ? buttons.length - 1 : position - 1
      : (position + 1) % buttons.length;
    event.preventDefault();
    buttons[next].focus();
  }

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={memory.caption}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 touch-none overflow-hidden overscroll-contain bg-[#4b2348]/90 p-4 outline-none sm:bg-[#4b2348]/80 sm:backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.figure
          key={index}
          custom={direction}
          variants={{
            enter: (d: number) => ({ opacity: 0, x: d * 90, rotate: d * 4 }),
            show: { opacity: 1, x: 0, rotate: 0 },
            leave: (d: number) => ({ opacity: 0, x: d * -90, rotate: d * -4 }),
          }}
          initial="enter"
          animate="show"
          exit="leave"
          transition={{ duration: 0.25 }}
          drag="x"
          dragSnapToOrigin
          dragElastic={0.5}
          onDragEnd={(_, { offset }) => {
            if (offset.x < -SWIPE_PX) move(1);
            else if (offset.x > SWIPE_PX) move(-1);
          }}
          onClick={(event) => event.stopPropagation()}
          // As wide as fits, without letting tall photos push the buttons away.
          style={{ width: `min(92vw, 40rem, ${(60 * shape).toFixed(1)}dvh)` }}
          className="min-w-60 cursor-grab rounded-md bg-white p-3 pb-5 shadow-2xl active:cursor-grabbing sm:p-5"
        >
          <div
            className="relative overflow-hidden rounded-sm bg-cream"
            style={{ aspectRatio: shape }}
          >
            <MemoryPhoto memory={memory} sizes="(max-width: 700px) 92vw, 640px" fit="contain" />
          </div>
          <figcaption className="pt-4 text-center font-hand text-2xl leading-tight text-plum">
            {memory.caption}
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <div className="flex items-center gap-4" onClick={(event) => event.stopPropagation()}>
        <button type="button" className={roundButton} onClick={() => move(-1)} aria-label="Previous photo">
          <ChevronLeft />
        </button>
        <button type="button" className={roundButton} onClick={onClose} aria-label="Close photo">
          <X />
        </button>
        <button type="button" className={roundButton} onClick={() => move(1)} aria-label="Next photo">
          <ChevronRight />
        </button>
      </div>
    </motion.div>,
    document.body,
  );
}
