"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useAnimeScrollReveal } from "@/app/hooks/useAnimeScrollReveal";

export default function HomeChallengeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useAnimeScrollReveal(sectionRef, "[data-challenge-reveal]");

  return (
    <section ref={sectionRef} className="home-challenge-section mt-12 py-12">
      <div className="mx-auto flex max-w-280 items-center justify-between px-5 max-[768px]:flex-col max-[768px]:gap-8">
        <div className="content">
          <h2 data-challenge-reveal className="mt-2 text-5xl leading-[0.94] font-medium text-(--primary)">
            The Challenge
          </h2>
          <p data-challenge-reveal className="mt-4 max-w-112.5 text-base font-light tracking-tight text-(--tertiary)">
            Families raising children with special needs often face unique challenges, including limited access to resources, social stigma, and financial strain. These challenges can make it difficult for families to provide the care and support their children need to thrive.
          </p>
          <Link data-challenge-reveal href="/our-mission" className="group mt-4 flex w-fit items-center gap-2 bg-transparent text-base text-(--primary) underline decoration-[#aab89c] decoration-1 underline-offset-4 transition">
            Read more
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <figure data-challenge-reveal className="w-full max-w-137.5">
          <Image
            src="https://images.pexels.com/photos/19428909/pexels-photo-19428909.jpeg"
            alt="Children with special needs"
            width={800}
            height={400}
            unoptimized
            className="mt-8 h-100 w-full rounded-lg object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
