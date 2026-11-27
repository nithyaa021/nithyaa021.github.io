import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * A soft, slowly drifting colour mesh fixed behind the whole page.
 * It gives the light theme depth without any hard shapes or noise.
 */
export function BackgroundFx() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const driftY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const driftY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={reduced ? undefined : { y: driftY }}
        className="aurora absolute -left-[12%] top-[-10%] h-[52vw] w-[52vw] rounded-full opacity-70"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, var(--accent-soft), transparent 68%)",
          }}
        />
      </motion.div>

      <motion.div
        style={reduced ? undefined : { y: driftY2 }}
        className="aurora absolute right-[-14%] top-[24%] h-[46vw] w-[46vw] rounded-full opacity-60 [animation-delay:-9s]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, var(--accent-2-soft), transparent 70%)",
          }}
        />
      </motion.div>

      {/* Fine grid that fades toward the edges */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 10%, transparent 75%)",
        }}
      />
    </div>
  );
}
