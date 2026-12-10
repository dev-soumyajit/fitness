/**
 * Single GSAP entry point. Import gsap, plugins and useGSAP from here so the
 * plugins are registered exactly once.
 *
 * GSAP (incl. ScrollTrigger and SplitText) is free for commercial use under
 * the GSAP "Standard No Charge" license since v3.13.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // Mobile URL-bar show/hide shouldn't trigger expensive refreshes.
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "expo.out", duration: 1 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
