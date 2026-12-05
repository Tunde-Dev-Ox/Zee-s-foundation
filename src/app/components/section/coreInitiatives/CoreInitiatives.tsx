"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate } from "animejs";
import {
  ArrowUpRight,
  BookOpenCheck,
  HeartHandshake,
  Lightbulb,
  UsersRound,
} from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const initiatives = [
  {
    title: "Awareness & advocacy",
    description:
      "We share lived experiences, host learning opportunities, and help communities build a more understanding and inclusive world for children with special needs.",
    Icon: HeartHandshake,
    img: "https://images.pexels.com/photos/8385828/pexels-photo-8385828.jpeg",
  },
  {
    title: "Child development",
    description:
      "We connect families with guidance and support that helps children grow, learn, and participate in ways that work for them.",
    Icon: Lightbulb,
    img: "https://images.pexels.com/photos/8430213/pexels-photo-8430213.jpeg",
  },
  {
    title: "Resources & guidance",
    description:
      "We make practical, easy-to-use information available to caregivers as they navigate services, education, and everyday care.",
    Icon: BookOpenCheck,
    img: "https://images.pexels.com/photos/8260576/pexels-photo-8260576.jpeg",
  },
  {
    title: "Family community",
    description:
      "We create welcoming spaces where parents and caregivers can meet, share what they have learned, and find encouragement from people who understand.",
    Icon: UsersRound,
    img: "https://images.pexels.com/photos/22686574/pexels-photo-22686574.jpeg",
  },
];

export default function CoreInitiatives() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageLayers, setImageLayers] = useState({
    current: 0,
    previous: null as number | null,
  });
  const imageFrameRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const frame = imageFrameRef.current;
    const { current, previous } = imageLayers;
    if (!frame || previous === null) return;

    const incoming = frame.querySelector<HTMLImageElement>(
      `[data-initiative-image="${current}"]`,
    );
    const outgoing = frame.querySelector<HTMLImageElement>(
      `[data-initiative-image="${previous}"]`,
    );
    if (!incoming || !outgoing) return;

    let incomingAnimation: ReturnType<typeof animate> | undefined;
    let outgoingAnimation: ReturnType<typeof animate> | undefined;
    let completed = false;

    const transition = () => {
      incomingAnimation = animate(incoming, {
        opacity: [0, 1],
        scale: [1.08, 1],
        filter: ["blur(5px) saturate(.85)", "blur(0px) saturate(1)"],
        duration: 780,
        ease: "outCubic",
        onComplete: () => {
          completed = true;
          incoming.style.opacity = "1";
          incoming.style.transform = "scale(1)";
          incoming.style.filter = "none";
          setImageLayers((layers) =>
            layers.current === current
              ? { current, previous: null }
              : layers,
          );
        },
      });
      outgoingAnimation = animate(outgoing, {
        opacity: [1, 0],
        scale: [1, 0.985],
        duration: 560,
        ease: "inOutSine",
      });
    };

    if (incoming.complete && incoming.naturalWidth > 0) {
      transition();
    } else {
      incoming.addEventListener("load", transition, { once: true });
      incoming.addEventListener("error", transition, { once: true });
    }

    return () => {
      incoming.removeEventListener("load", transition);
      incoming.removeEventListener("error", transition);
      if (!completed) {
        incomingAnimation?.revert();
        outgoingAnimation?.revert();
      }
    };
  }, [imageLayers]);

  return (
    <section aria-labelledby="initiatives-title" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2 id="initiatives-title" className="mb-8 text-5xl leading-tight tracking-[-0.04em] text-(--primary)">
            Support that meets families where they are.
          </h2>

          <div className="space-y-2">
            {initiatives.map(({ title, description, Icon }, index) => {
              const isActive = activeIndex === index;
              const panelId = `initiative-panel-${index}`;

              return (
                <div
                  key={title}
                  className={`rounded-2xl transition-colors duration-300 ${
                    isActive ? "bg-(--secondary)" : "bg-transparent hover:bg-(--secondary)"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => {
                        if (isActive) {
                          setActiveIndex(-1);
                          return;
                        }
                        setActiveIndex(index);
                        const prefersReducedMotion = window.matchMedia(
                          "(prefers-reduced-motion: reduce)",
                        ).matches;
                        setImageLayers((layers) =>
                          layers.current === index
                            ? layers
                            : {
                                current: index,
                                previous: prefersReducedMotion ? null : layers.current,
                              },
                        );
                      }}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left text-[#27241f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532d] cursor-pointer"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#173b2d]/10 text-[#173b2d]">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="flex-1 text-lg font-medium sm:text-xl">{title}</span>
                      <span
                        aria-hidden="true"
                        className={`text-2xl font-light text-[#173b2d] transition-transform duration-300 ${
                          isActive ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    hidden={!isActive}
                    className="pb-5 pl-[4.75rem] pr-6 text-sm leading-relaxed text-[#4c5047] sm:text-base"
                  >
                    {description}
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/our-mission"
            className="group mt-7 inline-flex items-center gap-2 text-base font-semibold text-[#173b2d] underline decoration-[#aab89c] decoration-1 underline-offset-4 transition-colors"
          >
            Explore our mission
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <figure ref={imageFrameRef} className="relative min-h-[380px] overflow-hidden rounded-[1.75rem] bg-[#d6ddc9] sm:min-h-[520px] lg:min-h-[640px]">
          {imageLayers.previous !== null && (
            <Image
              key={`previous-${imageLayers.previous}`}
              data-initiative-image={imageLayers.previous}
              src={initiatives[imageLayers.previous].img}
              alt="A caregiver reading with a child outdoors"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="absolute inset-0 object-cover object-center"
              style={{ opacity: 1, transform: "scale(1)", filter: "none", zIndex: 1 }}
            />
          )}
          <Image
            key={`current-${imageLayers.current}`}
            data-initiative-image={imageLayers.current}
            src={initiatives[imageLayers.current].img}
            alt="A caregiver reading with a child outdoors"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="absolute inset-0 object-cover object-center"
            style={{
              opacity: imageLayers.previous === null ? 1 : 0,
              transform: imageLayers.previous === null ? "scale(1)" : "scale(1.08)",
              filter: imageLayers.previous === null ? "none" : "blur(5px) saturate(.85)",
              zIndex: 2,
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10291f]/45 via-transparent to-transparent" />
          <figcaption className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-lg backdrop-blur-sm sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
            <p className="text-lg font-semibold text-[#173b2d] sm:text-xl">Care that connects us.</p>
            <p className="mt-1 text-sm leading-relaxed text-[#687268] sm:text-base">
              Every family deserves understanding, practical support, and a community beside them.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
