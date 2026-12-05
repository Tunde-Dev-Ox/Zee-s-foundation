"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, createDrawable, stagger } from "animejs";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function FooterLandscape() {
  const landscapeRef = useRef<SVGSVGElement>(null);

  useIsomorphicLayoutEffect(() => {
    const landscape = landscapeRef.current;
    if (!landscape || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lineArt = createDrawable(landscape.querySelectorAll("[data-landscape-line]"));
    const people = landscape.querySelector<SVGGElement>("[data-landscape-people]");
    const animations: ReturnType<typeof animate>[] = [];
    let observer: IntersectionObserver | undefined;

    const reveal = () => {
      observer?.disconnect();
      if (lineArt.length > 0) {
        animations.push(animate(lineArt, {
          draw: ["0 0", "0 1"],
          delay: stagger(100),
          duration: 1500,
          ease: "inOutSine",
        }));
      }
      if (people) {
        animations.push(animate(people, {
          opacity: [0, 1],
          y: [10, 0],
          delay: 500,
          duration: 900,
          ease: "outCubic",
        }));
      }
    };

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) reveal();
    }, { threshold: 0.15 });
    observer.observe(landscape);

    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.revert());
    };
  }, []);

  return (
    <svg
      ref={landscapeRef}
      aria-hidden="true"
      viewBox="0 0 1440 250"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 bottom-0 -z-10 h-[210px] w-full sm:h-[250px]"
    >
      <path d="M0 84Q75 99 145 78T290 81q70 16 140-2t144 1q78 15 150-3t140 2q76 12 149-3t149 7q67 10 136-7t137 2v172H0Z" fill="#eee6d4" />
      <path data-landscape-line d="M0 85q75 14 145-7t145 3q70 16 140-2t144 1q78 15 150-3t140 2q76 12 149-3t149 7q67 10 136-7t137 2" fill="none" stroke="#bfae8d" strokeWidth="2" />
      <path data-landscape-line d="M0 108q92-13 176 4t157-3q85-17 174 1t180 0q92-13 175 2t177 0q101-18 185 0t216 2" fill="none" stroke="#c8b999" strokeWidth="1.2" />
      <path data-landscape-line d="M0 132q98-8 192 5t174-5q92-13 187 1t189 4q93-12 184 0t178-3q114-12 201 0t135 0" fill="none" stroke="#c8b999" strokeWidth="1" />
      <path data-landscape-line d="M0 157q84-10 166 3t171-1q94-10 184 2t180-1q96-8 189 0t187-2q93-10 178 2t185-1" fill="none" stroke="#d0c2a6" strokeWidth="1" />

      <g fill="none" stroke="#365d46" strokeLinecap="round" strokeLinejoin="round">
        <path data-landscape-line d="M0 202q24-4 49 1m31-11q18 0 35 3m83 17q22-6 43-2m80-21q25-5 45 0m97 20q21-6 44-1m61-23q20-2 38 2m93 22q23-7 48-1m72-25q24-4 46 1m73 22q20-7 42-2m85-20q24-3 46 2m85 19q27-5 50 0m73-21q22-3 46 1m52 23q19-5 36-1" strokeWidth="1.3" />
        <path data-landscape-line d="M26 207l-8-10m8 10 8-13m47 2-4-11m4 11 9-14m146 28-6-12m6 12 9-15m55-13-8-12m8 12 9-14m106 35-7-13m7 13 10-17m104-18-7-11m7 11 8-13m96 47-7-12m7 12 9-16m94-17-8-12m8 12 10-15m90 36-7-13m7 13 9-17m101-10-7-12m7 12 9-15m78 36-6-12m6 12 9-15m100-17-6-11m6 11 10-14" strokeWidth="1.5" />
      </g>

      <g data-landscape-people fill="none" stroke="#173b2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
        <circle cx="745" cy="144" r="8" fill="#eee6d4" />
        <path data-landscape-line d="M745 153v31m0-22-14 13m14-13 13 12m-13 10-10 20m10-20 12 19" />
        <circle cx="777" cy="157" r="6" fill="#eee6d4" />
        <path data-landscape-line d="M777 164v22m0-15-10 7m10-7 10 7m-10 8-7 16m7-16 8 15" />
      </g>
      <path data-landscape-line d="M728 205q-17 4-27 12m99-7q17 1 28 9" fill="none" stroke="#365d46" strokeWidth="1.5" />
    </svg>
  );
}
