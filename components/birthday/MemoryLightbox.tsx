import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, memories } from "@/config/birthday";
import { MemoryPhoto } from "./MemoryPhoto";
import { MemoryVideo } from "./MemoryVideo";

const SWIPE_PX = 60;
const SIZES = "(max-width: 700px) 92vw, 640px";
/** Used until a picture has loaded and its real shape is known. */
const USUAL_SHAPE = { wide: 16 / 9, tall: 9 / 16 };

const roundButton =
  "grid h-12 w-12 place-items-center rounded-full bg-white text-plum shadow-lg transition-colors hover:bg-blush";

type MemoryLightboxProps = {
  startIndex: number;
  /** Where the tapped card sits, measured from the middle of the screen. */
  origin: { x: number; y: number };
  /** Width divided by height, by URL. */
  shapes: Record<string, number>;
  onShape: (src: string, ratio: number) => void;
  onVideoActive: (active: boolean) => void;
  onClose: () => void;
};

export function MemoryLightbox({
  startIndex,
  origin,
  shapes,
  onShape,
  onVideoActive,
  onClose,
}: MemoryLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const [direction, setDirection] = useState(1);
  const [hasMoved, setHasMoved] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const dragControls = useDragControls();
  const memory = memories[index];
  const shape = shapes[memory.src] ?? USUAL_SHAPE[memory.size];
  const atCard = { ...origin, scale: 0.3, rotate: -10, opacity: 0 };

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
    setHasMoved(true);
    setDirection(step);
    setIndex((i) => (i + step + memories.length) % memories.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") onClose();
    // On the video slider, the arrow keys move through the video instead.
    if (!(event.target instanceof HTMLInputElement)) {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }
    if (event.key !== "Tab") return;

    // Keep Tab inside the preview while it is open.
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>("button, input:enabled")];
    const position = stops.indexOf(document.activeElement as HTMLElement);
    const next = event.shiftKey
      ? position <= 0 ? stops.length - 1 : position - 1
      : (position + 1) % stops.length;
    event.preventDefault();
    stops[next].focus();
  }

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={memory.caption}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onPointerDownCapture={() => {
        dragged.current = false;
      }}
      onClickCapture={(event) => {
        // Letting go after a swipe also counts as a click; ignore that one.
        if (dragged.current) event.stopPropagation();
        dragged.current = false;
      }}
      onClick={onClose}
      className="viewer fixed inset-0 z-50 flex touch-none flex-col items-center justify-center gap-5 overflow-hidden overscroll-contain bg-[radial-gradient(circle_at_50%_40%,rgb(138_62_112/0.94),rgb(58_24_58/0.97))] outline-none squat:flex-row"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Lifts the memory off the page, and lays it back down on closing. */}
      <motion.div
        initial={atCard}
        animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
        exit={hasMoved ? { y: 60, scale: 0.85, opacity: 0 } : atCard}
        transition={{ type: "spring", stiffness: 190, damping: 23 }}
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
            dragControls={dragControls}
            dragListener={false}
            dragSnapToOrigin
            dragElastic={0.5}
            onPointerDown={(event) => dragControls.start(event)}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={(_, { offset }) => {
              if (offset.x < -SWIPE_PX) move(1);
              else if (offset.x > SWIPE_PX) move(-1);
            }}
            onClick={(event) => event.stopPropagation()}
            // As wide as fits, without letting tall memories push the buttons away.
            style={{ width: `min(92vw, 40rem, calc(var(--room) * ${shape.toFixed(3)}))` }}
            className="min-w-44 cursor-grab rounded-2xl bg-white p-3 pb-4 shadow-2xl active:cursor-grabbing sm:p-4"
          >
            <div
              className="relative overflow-hidden rounded-xl bg-cream"
              style={{ aspectRatio: shape }}
            >
              {memory.type === "video" ? (
                <MemoryVideo
                  memory={memory}
                  sizes={SIZES}
                  playOnOpen={!hasMoved}
                  onActive={onVideoActive}
                  onShape={(ratio) => onShape(memory.src, ratio)}
                />
              ) : (
                <MemoryPhoto
                  memory={memory}
                  sizes={SIZES}
                  fit="contain"
                  onShape={(ratio) => onShape(memory.src, ratio)}
                />
              )}
            </div>
            <figcaption className="pt-3 text-center font-hand text-2xl leading-tight text-balance text-plum squat:pt-2 squat:text-lg squat:leading-tight">
              {memory.caption}
              <span className="block font-sans text-xs text-mauve">
                {index + 1} / {memories.length}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </motion.div>

      <div
        className="flex items-center gap-4 squat:flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={roundButton} onClick={() => move(-1)} aria-label="Previous memory">
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-plum shadow-lg transition-colors hover:bg-blush"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
          {gallery.closeLabel}
        </button>
        <button type="button" className={roundButton} onClick={() => move(1)} aria-label="Next memory">
          <ChevronRight />
        </button>
      </div>
    </motion.div>,
    document.body,
  );
}
