"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { animate, stagger } from "animejs";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useAnimeScrollReveal(
  sectionRef: RefObject<HTMLElement | null>,
  selector: string,
) {
  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = Array.from(section.querySelectorAll<HTMLElement>(selector));
    elements.forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(28px)";
      element.style.filter = "blur(8px)";
    });

    let animation: ReturnType<typeof animate> | undefined;
    let observer: IntersectionObserver | undefined;

    const reveal = () => {
      observer?.disconnect();
      animation = animate(elements, {
        opacity: [0, 1],
        y: [28, 0],
        filter: ["blur(8px)", "blur(0px)"],
        delay: stagger(120),
        duration: 950,
        ease: "outCubic",
      });
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) reveal();
      }, { threshold: 0.2 });
      observer.observe(section);
    } else {
      reveal();
    }

    return () => {
      observer?.disconnect();
      animation?.revert();
      elements.forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
        element.style.removeProperty("filter");
      });
    };
  }, [sectionRef, selector]);
}
