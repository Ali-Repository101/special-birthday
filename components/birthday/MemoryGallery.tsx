import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gallery, memories } from "@/config/birthday";
import { MemoryPhoto } from "./MemoryPhoto";
import { PhotoLightbox } from "./PhotoLightbox";
import { PrimaryButton } from "./PrimaryButton";

const TILTS = [-4, 2.5, -2, 3.5, -3, 4];
const TAPES = ["#ffc3d7", "#dcc8fa", "#ffd6bd"];

export function MemoryGallery({ onComplete }: { onComplete: () => void }) {
  // Measured from the thumbnails, so a preview opens at the right shape.
  const shapes = useRef<Record<string, number>>({});
  const [preview, setPreview] = useState<{
    index: number;
    shapes: Record<string, number>;
  } | null>(null);

  return (
    <section className="flex w-full max-w-5xl flex-col items-center">
      <h1 className="font-display text-[clamp(1.6rem,8.2vw,2.25rem)] leading-tight text-balance sm:text-6xl">
        {gallery.heading}
      </h1>
      <p className="mt-2 sm:mt-3 sm:text-lg">{gallery.subtitle}</p>

      <ul className="mt-8 grid sm:mt-10 w-full grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
        {memories.map((memory, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 70, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: TILTS[i % TILTS.length] }}
            transition={{ type: "spring", stiffness: 80, damping: 13, delay: 0.2 + i * 0.13 }}
          >
            <div
              className="animate-bob h-full"
              style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${3.4 + (i % 3) * 0.7}s` }}
            >
              <motion.button
                type="button"
                onClick={() => setPreview({ index: i, shapes: { ...shapes.current } })}
                whileHover={{ scale: 1.06, rotate: -TILTS[i % TILTS.length], y: -6 }}
                whileTap={{ scale: 0.97 }}
                className="relative flex h-full w-full flex-col rounded-md bg-white p-2 pb-4 shadow-[0_22px_40px_-20px_rgb(110_50_100/0.55),0_2px_6px_rgb(110_50_100/0.12)] sm:p-3.5 sm:pb-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-3 opacity-85 sm:w-20"
                  style={{ background: TAPES[i % TAPES.length] }}
                />
                <span className="relative block aspect-square w-full overflow-hidden rounded-sm bg-cream">
                  <MemoryPhoto
                    memory={memory}
                    sizes="(max-width: 767px) 80vw, 540px"
                    fit="cover"
                    onShape={(ratio) => {
                      shapes.current[memory.src] = ratio;
                    }}
                  />
                </span>
                <span className="flex flex-1 items-center justify-center pt-3 font-hand text-lg leading-tight sm:text-2xl sm:leading-tight">
                  {memory.caption}
                </span>
              </motion.button>
            </div>
          </motion.li>
        ))}
      </ul>

      <PrimaryButton className="mt-9 sm:mt-12" onClick={onComplete}>
        {gallery.button}
      </PrimaryButton>

      <AnimatePresence>
        {preview && (
          <PhotoLightbox
            startIndex={preview.index}
            shapes={preview.shapes}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
