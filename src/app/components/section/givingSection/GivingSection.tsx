import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";

export default function GivingSection() {
  return (
    <section aria-labelledby="giving-title" className="bg-[#f8f6f0] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <h2 id="giving-title" className="max-w-[950px] text-6xl leading-[1.05] tracking-tight text-(--primary)">
          The right support can change a family&apos;s story.
        </h2>
        <p className="mt-6 max-w-[650px] text-base leading-relaxed text-(--tertiary)">
          Your gift helps connect families raising children with special needs to practical resources, community, and advocacy across Africa.
        </p>

        <Link
          href="/donate"
          className="flex items-center gap-2 group text-base text-(--primary) transition bg-transparent border border-(--primary) px-4 py-2 rounded-md mt-6 w-fit"
        >
          Give to Zira
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <aside className="mt-12 grid w-full max-w-[840px] gap-5 rounded-2xl border border-(--primary)/20 bg-white/75 p-6 text-left sm:grid-cols-[auto_1fr] sm:items-center sm:gap-7 sm:p-8">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#e8efe3] text-[#24583e]">
            <HeartHandshake size={26} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-semibold text-[#173b2d] sm:text-xl">Giving that stays close to our mission</p>
            <p className="mt-2 text-sm leading-relaxed text-[#687268] sm:text-base">
              Every contribution helps move our family-centered work forward—from sharing useful resources to building supportive connections.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
