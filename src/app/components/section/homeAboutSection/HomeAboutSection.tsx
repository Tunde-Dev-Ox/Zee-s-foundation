"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useAnimeScrollReveal } from "@/app/hooks/useAnimeScrollReveal";

export default function HomeAboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useAnimeScrollReveal(sectionRef, "[data-about-reveal]");

  return (
    <section ref={sectionRef} className="home-about-section pt-14">
      <div className="mx-auto max-w-[1120px] px-5">
        <span data-about-reveal className="text-sm font-light text-(--primary)">
          About
        </span>
        <h2 data-about-reveal className="mt-2 text-5xl leading-[0.94] font-medium text-(--primary)">
          Zira Childcare Foundation is a non-profit organization dedicated to supporting children with special needs and their families across Africa.
        </h2>
        <div className="mt-8 flex justify-end">
          <p data-about-reveal className="max-w-120 text-justify text-base font-light tracking-tight text-(--tertiary)">
            We bring together a community of parents, caregivers, and professionals to provide resources, advocacy, and support for families raising children with special needs. <br /><br />
            Why? Because no family should have to find their way alone. We believe that every child deserves the opportunity to thrive, and we are committed to empowering families to provide the best care and support for their children.
            <Link href="/our-mission" className="group mt-4 flex w-fit items-center gap-2 bg-transparent text-base text-(--primary) underline decoration-[#aab89c] decoration-1 underline-offset-4 transition">
              Read more
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
