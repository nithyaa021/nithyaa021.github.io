import type Lenis from "lenis";

/**
 * A module-level handle on the active Lenis instance so non-React code
 * (scroll locks, anchor jumps) can pause or drive smooth scrolling.
 */
let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function getLenis(): Lenis | null {
  return instance;
}
