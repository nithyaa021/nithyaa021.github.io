import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";

/**
 * Single place to register GSAP plugins. Importing this module anywhere is
 * safe — registration happens once and the same instances are reused.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

// Let ScrollTrigger read Lenis' smoothed scroll position without fighting it.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, Flip };
