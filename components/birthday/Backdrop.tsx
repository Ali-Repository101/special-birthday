import { AnimatePresence, motion } from "framer-motion";
import { Particles, type ParticleLayer } from "./Particles";

export type Stage =
  | "password"
  | "countdown"
  | "quiz"
  | "flowers"
  | "welcome"
  | "memories"
  | "friends"
  | "final";

type Scene = { sky: string; clouds: string; layers: ParticleLayer[] };

const PINKS = ["#ff9dbf", "#ffc2d7", "#f7a8d8"];
const CONFETTI = ["#ff9dbf", "#b99af0", "#ffbe94", "#fff"];

/** The sky moves from late evening, through dawn and day, to a soft sunset. */
const SCENES: Record<Stage, Scene> = {
  password: {
    sky: "linear-gradient(175deg, #cdb8f3 0%, #ecd0f3 45%, #ffd5e3 100%)",
    clouds: "#fff4fa",
    layers: [
      { shape: "star", motion: "twinkle", count: 22, colors: ["#fff", "#fff3c9"], size: [8, 20], duration: [2.5, 5.5] },
      { shape: "heart", motion: "rise", count: 9, colors: PINKS, size: [9, 18], duration: [16, 28] },
    ],
  },
  countdown: {
    sky: "linear-gradient(175deg, #b8a3ec 0%, #d9bff0 50%, #ffcbdc 100%)",
    clouds: "#fbeaf8",
    layers: [
      { shape: "star", motion: "twinkle", count: 34, colors: ["#fff", "#fff3c9"], size: [7, 22], duration: [2, 5] },
    ],
  },
  quiz: {
    sky: "linear-gradient(175deg, #ffe2cf 0%, #ffe9ec 48%, #ecdcfb 100%)",
    clouds: "#fffaf5",
    layers: [
      { shape: "dot", motion: "twinkle", count: 12, colors: ["#fff", "#ffc9a6"], size: [8, 18], duration: [3, 6] },
      { shape: "petal", motion: "fall", count: 7, colors: PINKS, size: [10, 18], duration: [16, 26] },
    ],
  },
  flowers: {
    sky: "linear-gradient(175deg, #ffd0df 0%, #ffe3ea 45%, #fff1e2 100%)",
    clouds: "#fffafc",
    layers: [
      { shape: "petal", motion: "fall", count: 34, colors: PINKS, size: [12, 26], duration: [7, 14] },
      { shape: "blossom", motion: "fall", count: 13, colors: ["#ffb3cd", "#e6c8fa", "#ffcdb2"], size: [22, 44], duration: [10, 18] },
      { shape: "dot", motion: "rise", count: 12, colors: ["#fff", "#ffe7ad"], size: [6, 14], duration: [9, 16] },
      { shape: "star", motion: "twinkle", count: 14, colors: ["#fff"], size: [10, 22], duration: [2, 4] },
    ],
  },
  welcome: {
    sky: "linear-gradient(175deg, #e5d3fb 0%, #ffdbe8 45%, #ffe6d2 100%)",
    clouds: "#fffaf6",
    layers: [
      { shape: "ribbon", motion: "fall", count: 14, colors: CONFETTI, size: [8, 14], duration: [11, 19] },
      { shape: "heart", motion: "rise", count: 10, colors: PINKS, size: [11, 24], duration: [13, 22] },
      { shape: "blossom", motion: "fall", count: 5, colors: ["#ffb3cd", "#e6c8fa"], size: [20, 34], duration: [15, 24] },
    ],
  },
  memories: {
    sky: "linear-gradient(175deg, #fff1e0 0%, #ffe5ea 50%, #ecdffc 100%)",
    clouds: "#fffcf8",
    layers: [
      { shape: "petal", motion: "fall", count: 9, colors: PINKS, size: [10, 20], duration: [14, 24] },
      { shape: "star", motion: "twinkle", count: 10, colors: ["#fff", "#ffd9a8"], size: [9, 18], duration: [3, 6] },
    ],
  },
  friends: {
    sky: "linear-gradient(175deg, #ffd6e4 0%, #fbdcf3 50%, #dccbf9 100%)",
    clouds: "#fff5fb",
    layers: [
      { shape: "heart", motion: "rise", count: 16, colors: PINKS, size: [10, 28], duration: [10, 20] },
    ],
  },
  final: {
    sky: "linear-gradient(175deg, #c3aef0 0%, #f3bfdd 48%, #ffd2b4 100%)",
    clouds: "#fff0ea",
    layers: [
      { shape: "star", motion: "twinkle", count: 26, colors: ["#fff", "#fff3c9"], size: [8, 22], duration: [2.5, 5] },
      { shape: "petal", motion: "fall", count: 12, colors: ["#ffb3cd", "#fff"], size: [11, 20], duration: [13, 22] },
      { shape: "heart", motion: "rise", count: 7, colors: ["#ff9dbf", "#fff"], size: [10, 20], duration: [15, 24] },
    ],
  },
};

function Clouds({ color }: { color: string }) {
  return (
    <div className="absolute inset-x-[-6%] bottom-0 h-[22vh] max-h-56">
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMax slice"
        className="animate-drift absolute inset-0 h-full w-full overflow-visible opacity-50"
      >
        <path
          fill={color}
          d="M0 200V110q50-50 110-20 40-70 120-40 50-50 110 5 70-30 110 30 60-55 130-15 60-65 140-15 50-40 110 5 60-45 120 0 60-50 120-5 60-40 130 15v130Z"
        />
      </svg>
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMax slice"
        className="animate-drift absolute inset-0 h-full w-full overflow-visible opacity-80 [animation-direction:alternate-reverse]"
      >
        <path
          fill={color}
          d="M0 200v-40q60-50 130-15 50-55 120-10 60-35 110 10 70-50 140-5 60-45 130 0 50-40 110 5 70-50 140-5 50-35 110 5 60-45 120-5 50-30 90 5v55Z"
        />
      </svg>
    </div>
  );
}

export function Backdrop({ stage }: { stage: Stage }) {
  const scene = SCENES[stage];
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={stage}
          className="absolute inset-0"
          style={{ background: scene.sky }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
        >
          <Clouds color={scene.clouds} />
          <Particles layers={scene.layers} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
