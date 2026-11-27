import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[130] h-[3px] origin-left bg-gradient-to-r from-accent via-accent2 to-accent shadow-[0_0_14px_-2px_var(--accent)]"
      style={{ scaleX }}
    />
  );
}
