"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function LegalMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // On a direct visit or refresh the brand intro covers the page, so hold the entrance until it exits.
      const introShowing = Boolean(window.document.querySelector(".wf-home-intro"));
      const entrance = gsap
        .timeline({ paused: introShowing, defaults: { ease: "power3.out" } })
        .fromTo(".wf-legal-enter", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 })
        .fromTo(".wf-legal-hero-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, "-=0.45")
        .fromTo(".wf-legal-toc", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "-=0.6");

      const sections = gsap.utils.toArray<HTMLElement>(".wf-legal-section", root);
      gsap.set(sections, { autoAlpha: 0, y: 26 });
      gsap.set(".wf-legal-rule", { scaleX: 0 });

      ScrollTrigger.batch(sections, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", overwrite: true });
          gsap.to(
            batch.map((section) => section.querySelector(".wf-legal-rule")),
            { scaleX: 1, duration: 0.8, delay: 0.2, stagger: 0.1, ease: "power2.inOut" },
          );
        },
      });

      if (!introShowing) return;
      const play = () => entrance.play();
      window.addEventListener("wf-home-intro-exit", play, { once: true });
      return () => window.removeEventListener("wf-home-intro-exit", play);
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
