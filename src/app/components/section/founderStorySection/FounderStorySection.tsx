"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";

const VIDEO_ID = "3r_Ri9aRYAI";

export default function FounderStorySection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-labelledby="founder-story-title" className="bg-[#f8f6f0] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
        <div className="max-w-[580px]">
          <h2 id="founder-story-title" className="text-4xl leading-[1.05] tracking-[-0.045em] text-(--primary) sm:text-5xl lg:text-6xl">
            A mother&apos;s search for support became a community.
          </h2>

          {/* <blockquote className="mt-8 border-l-2 border-[#9bdd55] pl-5 text-xl leading-snug text-[#173b2d] sm:text-2xl">
            “No family should have to find their way alone.”
          </blockquote> */}

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/our-mission"
              className="flex group items-center gap-2 text-base text-(--primary) transition bg-transparent border border-(--primary) px-4 py-2 rounded-md w-fit"
            >
              Our mission
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <span className="text-sm text-(--tertiary) inline-block">Emayak Ochonogor · Founder</span>
          </div>
        </div>

        <figure className="relative">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-[#dbe5d5]" aria-hidden="true" />
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-[#11251a] shadow-[0_24px_64px_rgba(23,59,45,0.2)]">
            {isPlaying ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&playsinline=1&rel=0`}
                title="Emayak Ochonogor shares the story behind Zira Childcare Foundation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                <Image
                  src={`https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`}
                  alt="Preview of Emayak Ochonogor sharing her family’s story"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8">
                  <div className="text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Founder story</p>
                    <p className="mt-2 text-lg font-medium sm:text-2xl">A true life story</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-[#173b2d] shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-16"
                    aria-label="Play Emayak Ochonogor's founder story video"
                  >
                    <Play size={21} fill="currentColor" aria-hidden="true" className="ml-1" />
                  </button>
                </div>
              </>
            )}
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 px-1 text-sm text-[#72786e]">
            <span>Emayak shares the experience that inspired Zira.</span>
            <span className="shrink-0">Watch the story</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
