import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { setLenis } from "../lib/lenis";

/**
 * Keeps the module-level Lenis handle in sync, drives Lenis from GSAP's ticker
 * and wires ScrollTrigger to the smoothed scroll position. This is the
 * canonical Lenis + ScrollTrigger setup so both stay perfectly in step.
 */
function LenisBridge() {
  const lenis = useLenis();

  useEffect(() => {
    setLenis(lenis ?? null);
    return () => setLenis(null);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    // Fonts and images settle after first paint; refresh once they do.
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      window.removeEventListener("load", refresh);
    };
  }, [lenis]);

  // Intercept same-page anchor clicks so they glide instead of jumping.
  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!target) return;

      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;

      const el = document.querySelector(hash);
      if (!el) return;

      event.preventDefault();
      lenis.scrollTo(el as HTMLElement, {
        offset: -80,
        duration: 1.2,
      });
      history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

/**
 * Page-level smooth scrolling. Disabled entirely when the visitor prefers
 * reduced motion, so native scrolling is left untouched.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        duration: 1.1,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        smoothWheel: true,
        // GSAP's ticker advances Lenis, so Lenis must not run its own RAF.
        autoRaf: false,
      }}
    >
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
