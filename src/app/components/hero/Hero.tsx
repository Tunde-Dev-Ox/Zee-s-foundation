"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { ArrowUpRight } from "lucide-react";
import { GiTakeMyMoney } from "react-icons/gi";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const video = hero.querySelector("video");
    const shade = hero.querySelector<HTMLElement>("[data-hero-shade]");
    const content = hero.querySelector<HTMLElement>("[data-hero-content]");
    const headlineLines = hero.querySelectorAll<HTMLElement>("[data-hero-line]");
    const actions = hero.querySelector<HTMLElement>("[data-hero-actions]");

    const animations: ReturnType<typeof animate>[] = [];

    if (video) {
      animations.push(animate(video, {
        scale: [1.12, 1.02],
        duration: 2400,
        ease: "outCubic",
      }));
    }
    if (shade) {
      animations.push(animate(shade, {
        opacity: [0.35, 1],
        duration: 1500,
        ease: "outQuad",
      }));
    }
    if (content) {
      animations.push(animate(content, {
        opacity: [0, 1],
        y: [28, 0],
        duration: 950,
        delay: 180,
        ease: "outQuart",
      }));
    }
    if (headlineLines.length > 0) {
      animations.push(animate(headlineLines, {
        opacity: [0, 1],
        y: ["112%", "0%"],
        filter: ["blur(12px)", "blur(0px)"],
        duration: 1150,
        delay: stagger(150, { start: 260 }),
        ease: "outExpo",
      }));
    }
    if (actions) {
      animations.push(animate(actions, {
        opacity: [0, 1],
        y: [20, 0],
        duration: 800,
        delay: 760,
        ease: "outQuart",
      }));
    }

    return () => animations.forEach((animation) => animation.revert());
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative isolate flex items-end overflow-hidden text-white h-screen"
    >
      <video
        src="https://www.pexels.com/download/video/5336511/"
        className="-z-20 object-cover object-[center_44%] absolute inset-0 h-full w-full"
        autoPlay
        poster="/heroposter.png"
        playsInline
        preload="auto"
        loop
        muted
      />
      <div
        aria-hidden="true"
        data-hero-shade
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,4,0.2)_100%,rgba(0,0,0,0.6)_80%)]"
      />

      <div className="mx-auto w-full max-w-[1800px] px-6 pb-12 pt-36 sm:px-10 lg:px-12 absolute bottom-0 left-1/2 -translate-x-1/2">
        <div data-hero-content className="max-w-212.5">
          <h1
            id="hero-title"
            className="font-ultra max-w-212.5 text-[clamp(3rem,7.2vw,6.8rem)] leading-[0.94] tracking-tighter text-white text-balance"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block">A little support.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block">A world of possibility.</span>
            </span>
          </h1>
          <p className="mt-4 max-w-[600px] text-base font-light leading-relaxed text-white/85">
            Empowering families raising children with special needs across Africa. Because no family should have to find their way alone.
          </p>
          <div data-hero-actions className="mt-8 flex flex-wrap">
            <Link
              href="/donate"
              className="group inline-flex py-3 items-center justify-center gap-2 rounded-md border border-white px-8 text-base font-semibold text-white transition duration-300 ease-in-out hover:bg-(--secondary) hover:border-(--secondary) hover:text-(--primary) focus:outline-none focus:ring-2 focus:ring-(--primary) focus:ring-offset-2"
            >
              Get support
               <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/donate"
              className="group inline-flex min-h-14 items-center justify-center gap-2 px-8 text-base font-semibold text-white transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-(--primary) focus:ring-offset-2 underline decoration-white decoration-1 underline-offset-4"
            >
              Donate
              <span className="sr-only">to Zira Childcare Foundation</span>
              <GiTakeMyMoney size={26} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
