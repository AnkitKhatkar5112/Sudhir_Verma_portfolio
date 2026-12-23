"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";

let registered = false;

export const OSMO_EASE_NAME = "osmo-ease";
export const OSMO_EASE_CURVE = "0.625, 0.05, 0, 1";
export const OSMO_EASE_ARRAY = [0.625, 0.05, 0, 1] as const;
export const DM_LIFT_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";
export const PRELOADER_PILL_CSS = "cubic-bezier(0.7, 0, 0.2, 1)";

export function registerGsapPlugins() {
  if (typeof window === "undefined") return;
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, Flip);
  CustomEase.create(OSMO_EASE_NAME, OSMO_EASE_CURVE);
  gsap.defaults({
    ease: OSMO_EASE_NAME,
    duration: 0.8,
  });
  registered = true;
}

export { gsap, ScrollTrigger, CustomEase, SplitText, Flip };
