import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Video } from "lucide-react";
import { gallery, memories } from "@/config/birthday";
import { MemoryLightbox } from "./MemoryLightbox";
import { MemoryPhoto } from "./MemoryPhoto";
import { PrimaryButton } from "./PrimaryButton";
import { Blossom, Heart, Star } from "./Shapes";

const TILTS = [-1.5, -2.5, 2, 1.5, -1.2, 2.5, -2, 1.4];
const TAPES = ["#ffc3d7", "#dcc8fa", "#ffd6bd"];
const STICKERS = [
  { Shape: Heart, color: "#f2709c", place: "-bottom-3 -right-2 rotate-12" },
  { Shape: Star, color: "#f5b94f", place: "-bottom-3 -left-2 -rotate-12" },
  { Shape: Blossom, color: "#ffb3cd", place: "-top-3 -right-2 rotate-6" },
];

/** On narrow cards the play button sits in the corner, clear of their faces. */
const CARD_LAYOUT = {
  wide: { card: "col-span-2", picture: "aspect-video", play: "place-items-center" },
  tall: { card: "", picture: "aspect-3/4", play: "place-items-end p-2.5" },
};

type MemoryGalleryProps = {
  onComplete: () => void;
  /** Tells the page when a video's own sound should have the stage. */
  onVideoActive: (active: boolean) => void;
};

export function MemoryGallery({ onComplete, onVideoActive }: MemoryGalleryProps) {
  // Measured from the thumbnails, so a preview opens at the right shape.
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const [preview, setPreview] = useState<{
    index: number;
    origin: { x: number; y: number };
  } | null>(null);

  function rememberShape(src: string, ratio: number) {
    setShapes((known) => (known[src] === ratio ? known : { ...known, [src]: ratio }));
  }

  function open(index: number, { currentTarget }: MouseEvent<HTMLElement>) {
    const card = currentTarget.getBoundingClientRect();
    setPreview({
      index,
      origin: {
        x: card.left + card.width / 2 - window.innerWidth / 2,
        y: card.top + card.height / 2 - window.innerHeight / 2,
      },
    });
  }

  return (
    <section className="flex w-full max-w-5xl flex-col items-center">
      <h1 className="font-display text-[clamp(1.6rem,8.2vw,2.25rem)] leading-tight text-balance sm:text-6xl">
        {gallery.heading}
      </h1>
      <p className="mt-2 text-balance sm:mt-3 sm:text-lg">{gallery.subtitle}</p>

      {/* The scrapbook page: dotted paper with a stitched edge. */}
      <div className="mt-7 w-full max-w-2xl rounded-[1.75rem] bg-white/55 p-1.5 shadow-[0_30px_60px_-35px_rgb(110_50_100/0.5)] sm:mt-10 sm:rounded-[2.5rem] sm:p-3 lg:max-w-none">
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-8 rounded-[1.4rem] border-2 border-dashed border-petal/60 bg-[radial-gradient(rgb(198_44_105/0.13)_1px,transparent_1.5px)] bg-size-[18px_18px] px-2.5 py-8 sm:gap-x-8 sm:gap-y-11 sm:rounded-[1.9rem] sm:px-8 sm:py-11 lg:grid-cols-4">
          {memories.map((memory, i) => {
            const layout = CARD_LAYOUT[memory.size];
            const tilt = TILTS[i % TILTS.length];
            const { Shape, color, place } = STICKERS[i % STICKERS.length];
            return (
              <motion.li
                key={memory.src}
                className={layout.card}
                initial={{ opacity: 0, y: 60, rotate: tilt * 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.1 + (i % 2) * 0.12 }}
              >
                <div
                  className="animate-bob h-full"
                  style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${3.4 + (i % 3) * 0.7}s` }}
                >
                  <motion.button
                    type="button"
                    onClick={(event) => open(i, event)}
                    whileHover={{ scale: 1.04, rotate: -tilt, y: -6 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative flex h-full w-full flex-col rounded-2xl bg-white p-2 pb-3.5 shadow-[0_22px_40px_-20px_rgb(110_50_100/0.55),0_2px_6px_rgb(110_50_100/0.12)] sm:p-3 sm:pb-4"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-3 opacity-85 sm:w-20"
                      style={{ background: TAPES[i % TAPES.length] }}
                    />
                    <span
                      className={`relative block w-full overflow-hidden rounded-xl bg-cream ${layout.picture}`}
                    >
                      <MemoryPhoto
                        memory={memory}
                        sizes="(max-width: 767px) 92vw, 600px"
                        fit="cover"
                        onShape={(ratio) => rememberShape(memory.src, ratio)}
                      />
                      {memory.type === "video" && (
                        <>
                          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-rose-deep">
                            <Video size={13} aria-hidden="true" />
                            {gallery.videoLabel}
                          </span>
                          <span className={`absolute inset-0 grid ${layout.play}`} aria-hidden="true">
                            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-rose shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-110">
                              <Play size={22} className="translate-x-0.5" fill="currentColor" />
                            </span>
                          </span>
                        </>
                      )}
                    </span>
                    <span className="flex flex-1 items-center justify-center pt-2.5 font-hand text-xl leading-tight text-balance sm:text-2xl sm:leading-tight">
                      {memory.caption}
                    </span>
                    <Shape className={`absolute z-10 h-8 w-8 drop-shadow-sm ${place}`} color={color} />
                  </motion.button>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <PrimaryButton className="mt-9 sm:mt-12" onClick={onComplete}>
        {gallery.button}
      </PrimaryButton>

      <AnimatePresence>
        {preview && (
          <MemoryLightbox
            startIndex={preview.index}
            origin={preview.origin}
            shapes={shapes}
            onShape={rememberShape}
            onVideoActive={onVideoActive}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
