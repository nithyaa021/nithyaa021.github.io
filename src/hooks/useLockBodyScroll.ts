import { useEffect } from "react";
import { getLenis } from "../lib/lenis";

/**
 * Locks page scroll while a dialog is open, preserving the scrollbar gutter
 * so the layout does not jump when it closes. Also pauses smooth scrolling.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPadding = root.style.paddingRight;
    const gutter = window.innerWidth - root.clientWidth;
    const lenis = getLenis();

    root.style.overflow = "hidden";
    if (gutter > 0) root.style.paddingRight = `${gutter}px`;
    lenis?.stop();

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPadding;
      lenis?.start();
    };
  }, [locked]);
}
