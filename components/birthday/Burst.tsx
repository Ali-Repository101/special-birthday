import { motion } from "framer-motion";
import { Blossom, Heart, Ribbon, Star } from "./Shapes";

const MIXES = {
  hearts: [Heart],
  sparkles: [Star, Heart],
  party: [Ribbon, Star, Blossom, Heart],
};

const COLORS = ["#ff7fab", "#b99af0", "#ffb287", "#ffd36e", "#fff"];

type BurstProps = {
  mix: keyof typeof MIXES;
  count?: number;
  /** How far pieces travel, in px. */
  reach?: number;
};

/** One-shot celebration, flying out from the centre of its positioned parent. */
export function Burst({ mix, count = 22, reach = 170 }: BurstProps) {
  const shapes = MIXES[mix];
  return (
    <span
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 motion-reduce:hidden"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const Shape = shapes[i % shapes.length];
        const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.2;
        const distance = reach * (0.55 + ((i * 37) % 50) / 100);
        const size = 11 + ((i * 13) % 14);
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        return (
          <motion.span
            key={i}
            className="absolute"
            style={{ width: size, height: size, left: -size / 2, top: -size / 2 }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: [0, x, x * 1.1],
              y: [0, y, y + 90],
              scale: [0, 1, 0.7],
              opacity: [1, 1, 0],
              rotate: (i % 2 ? 1 : -1) * 220,
            }}
            transition={{ duration: 1.7, times: [0, 0.4, 1], ease: "easeOut" }}
          >
            <Shape className="h-full w-full" color={COLORS[i % COLORS.length]} />
          </motion.span>
        );
      })}
    </span>
  );
}
