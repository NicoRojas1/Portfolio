"use client";

import { gsap } from "gsap";

export const introAnimation = (container: HTMLElement | null) => {
  if (!container) return;
  const tl: GSAPTimeline = gsap.timeline();

  tl.from(".fade1", { opacity:0, x: -300,  duration: 1.5 })
    .from(".fade2", {opacity:0,x: 300, duration: 2} )
    .from(".fade3", {opacity:0, x: -300, duration: 1.5 });
};

