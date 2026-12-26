import { motion, type HTMLMotionProps } from "framer-motion";

export function PrimaryButton({
  className = "",
  type = "button",
  ...props
}: HTMLMotionProps<"button">) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-rose px-8 py-3.5 text-lg font-semibold text-white shadow-[0_12px_28px_-10px_rgb(198_44_105/0.7)] transition-colors hover:bg-rose-deep disabled:opacity-70 ${className}`}
      {...props}
    />
  );
}
