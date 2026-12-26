import { motion } from "framer-motion";

/** Heart-shaped padlock. The shackle lifts and swings when it opens. */
export function HeartLock({ open }: { open: boolean }) {
  return (
    <motion.div
      className="relative h-28 w-28 short:h-22 short:w-22 sm:h-36 sm:w-36"
      animate={open ? { scale: [1, 0.92, 1.15, 1.05] } : { scale: 1 }}
      transition={{ duration: 0.9 }}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-white blur-2xl"
        animate={{ opacity: open ? 1 : 0.6, scale: open ? 1.6 : 1 }}
        transition={{ duration: 0.8 }}
      />
      <svg
        viewBox="0 0 140 150"
        className="animate-bob relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lock-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb7d1" />
            <stop offset="1" stopColor="#e9618f" />
          </linearGradient>
          <linearGradient id="lock-shackle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff1c9" />
            <stop offset="1" stopColor="#eeb877" />
          </linearGradient>
        </defs>
        <motion.path
          d="M46 66V42a24 24 0 0 1 48 0v24"
          fill="none"
          stroke="url(#lock-shackle)"
          strokeWidth="11"
          strokeLinecap="round"
          style={{ transformBox: "fill-box", transformOrigin: "100% 100%" }}
          initial={false}
          animate={open ? { y: -14, rotate: 24 } : { y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 13 }}
        />
        <path
          d="M70 144C32 117 12 98 12 75c0-15 11-26 26-26 13 0 25 7 32 18 7-11 19-18 32-18 15 0 26 11 26 26 0 23-20 42-58 69Z"
          fill="url(#lock-body)"
        />
        <path
          d="M25 76c0-9 5-15 13-16"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.75"
        />
        <circle cx="70" cy="89" r="8.5" fill="#7c2850" />
        <path d="m66 92-4 19h16l-4-19Z" fill="#7c2850" />
      </svg>
    </motion.div>
  );
}
