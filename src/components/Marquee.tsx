import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { marqueeItems } from "../content";

export function Marquee() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 300, damping: 50 });

  // Shifting the strip with scroll speed makes the ribbon feel alive.
  const skew = useTransform(smooth, [-2500, 0, 2500], [-5, 0, 5]);
  const stripX = useTransform(smooth, [-2500, 0, 2500], [-60, 0, 60]);

  // Two copies keep the -50% translate seamless.
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-bg2/40 py-6">
      {/* Fading edges on both sides */}
      <div
        aria-hidden="true"
        className="marquee-mask pointer-events-none absolute inset-0 z-10"
      />

      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { skewX: skew, x: stripX }}
        className="will-change-transform"
      >
        <div className="marquee-track gap-8">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-ink"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-gradient-to-r from-accent to-accent2" />
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
