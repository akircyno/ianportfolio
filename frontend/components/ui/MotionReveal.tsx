"use client";

import { useEffect } from "react";

export default function MotionReveal() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.reveal = "visible";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    // Above-the-fold content stays visible; only off-screen sections are animated.
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.dataset.reveal = "pending";
        observer.observe(element);
      }
    });
    const revealAll = () => elements.forEach(element => { element.dataset.reveal = "visible"; });
    preference.addEventListener("change", revealAll);
    return () => { observer.disconnect(); revealAll(); preference.removeEventListener("change", revealAll); };
  }, []);
  return null;
}
