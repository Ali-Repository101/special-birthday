import type { CSSProperties } from "react";
import { Blossom, Dot, Heart, Petal, Ribbon, Star } from "./Shapes";

const SHAPES = {
  heart: Heart,
  star: Star,
  petal: Petal,
  blossom: Blossom,
  dot: Dot,
  ribbon: Ribbon,
};

export type ParticleLayer = {
  shape: keyof typeof SHAPES;
  motion: "fall" | "rise" | "twinkle";
  count: number;
  colors: string[];
  /** Smallest and largest size, in px. */
  size: [number, number];
  /** Shortest and longest loop, in seconds. */
  duration: [number, number];
};

/** Repeatable "random" number, so server and browser render the same thing. */
function seeded(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** Golden ratio steps keep any number of particles evenly spread out. */
const SPREAD = 0.618034;

/** Phones show this share of each layer: smaller screen, smaller battery. */
const PHONE_SHARE = 0.65;

const between = ([min, max]: [number, number], t: number) =>
  min + (max - min) * t;

export function Particles({ layers }: { layers: ParticleLayer[] }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {layers.flatMap((layer, layerIndex) =>
        Array.from({ length: layer.count }, (_, i) => {
          const seed = (layerIndex + 1) * 1000 + i * 7;
          const Shape = SHAPES[layer.shape];
          const duration = between(layer.duration, seeded(seed + 1));
          const style = {
            "--x": `${(((i * SPREAD + seeded(seed + 2) * 0.05) % 1) * 100).toFixed(2)}%`,
            "--y": `${(seeded(seed + 3) * 92).toFixed(2)}%`,
            "--size": `${between(layer.size, seeded(seed + 4)).toFixed(1)}px`,
            "--sway": `${((seeded(seed + 5) - 0.5) * 140).toFixed(1)}px`,
            "--duration": `${duration.toFixed(2)}s`,
            // Negative delay: the loop is already under way on first paint.
            "--delay": `${(-seeded(seed + 6) * duration).toFixed(2)}s`,
          } as CSSProperties;

          return (
            <span
              key={`${layerIndex}-${i}`}
              className={`particle particle-${layer.motion} ${
                i >= layer.count * PHONE_SHARE ? "max-sm:hidden" : ""
              }`}
              style={style}
            >
              <Shape
                className="h-full w-full"
                color={layer.colors[i % layer.colors.length]}
              />
            </span>
          );
        }),
      )}
    </div>
  );
}
