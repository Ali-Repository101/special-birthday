import { AnimatePresence, motion } from "framer-motion";
import { Blossom, Heart } from "./Shapes";

const CANDLES = [
  { x: 98, digit: "M-5 5 L2 -3 V22", color: "#b99af0" },
  { x: 146, digit: "M6 22 V-3 L-9 13 H11", color: "#ff7fab" },
];

/** Three tiers with a "1" and a "4" candle. Flames go out once lit is false. */
export function Cake({ lit }: { lit: boolean }) {
  return (
    <div className="relative h-46 w-46 short:h-34 short:w-34 sm:h-72 sm:w-72">
      <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="flame">
            <stop offset="0" stopColor="#fff7d6" />
            <stop offset="0.6" stopColor="#ffd36e" />
            <stop offset="1" stopColor="#ff9e6b" />
          </radialGradient>
        </defs>

        <ellipse cx="120" cy="226" rx="112" ry="11" fill="#c79bd0" opacity="0.35" />
        <path d="M14 214h212l-14 12H28Z" fill="#fff" />

        <rect x="28" y="160" width="184" height="56" rx="12" fill="#ffc3d7" />
        <rect x="50" y="112" width="140" height="52" rx="11" fill="#fff1dc" />
        <rect x="72" y="70" width="96" height="46" rx="10" fill="#dcc8fa" />

        {/* Icing drips, one row per tier */}
        <path
          d="M28 172a12 12 0 0 1 12-12h160a12 12 0 0 1 12 12v6c0 11-15 11-15 0-1 15-17 15-18 1-1 9-16 9-17-1-1 18-18 18-19 1-1 10-16 10-17 0-1 14-17 14-18 0-1 10-16 10-17-1-1 18-18 18-19 1-1 10-16 9-17 0-1 11-17 11-18-1-1 7-9 7-9-4Z"
          fill="#fff"
        />
        <path
          d="M50 123a11 11 0 0 1 11-11h118a11 11 0 0 1 11 11v5c0 10-14 10-14 0-1 14-16 14-17 0-1 9-15 9-16 0-1 15-17 15-18 0-1 9-15 9-16 0-1 13-16 13-17 0-1 9-15 9-16 0-1 12-15 12-16 0 0 8-10 8-10-5Z"
          fill="#ffa9c6"
        />
        <path
          d="M72 80a10 10 0 0 1 10-10h76a10 10 0 0 1 10 10v4c0 9-12 9-13 0-1 12-14 12-15 0-1 8-13 8-14 0-1 13-14 13-15 0-1 8-13 8-14 0-1 11-14 11-15 0-1 7-10 7-10-4Z"
          fill="#fff"
        />

        {CANDLES.map(({ x, digit, color }) => (
          <g key={x} transform={`translate(${x} 45)`}>
            <path
              d={digit}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <AnimatePresence>
              {lit && (
                <motion.g
                  exit={{ opacity: 0, scale: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <circle cx="4" cy="-19" r="20" fill="#ffe7ad" opacity="0.5" />
                  <path
                    className="animate-flicker"
                    d="M4 -9c-8-5-6-13 0-21 6 8 8 16 0 21Z"
                    fill="url(#flame)"
                  />
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        ))}
      </svg>
      <Heart className="absolute left-[46%] top-[78%] w-[8%] text-rose" />
      <Blossom className="absolute bottom-[4%] left-[2%] w-[19%]" />
      <Blossom className="absolute bottom-[1%] left-[16%] w-[13%]" color="#e0c4fa" />
      <Blossom className="absolute bottom-[4%] right-[2%] w-[19%]" color="#ffc7a8" />
      <Blossom className="absolute right-[16%] top-[43%] w-[13%]" />
    </div>
  );
}
