import Link from "next/link";
import { ArrowUpRight, Heart, Sprout, UsersRound } from "lucide-react";

const missionOutcomes2030 = [
  {
    title: "Care within reach",
    description:
      "Families can find trusted, practical support wherever they are.",
    Icon: Heart,
  },
  {
    title: "Every child included",
    description:
      "Children with special needs are seen, valued, and able to thrive.",
    Icon: Sprout,
  },
  {
    title: "A stronger community",
    description:
      "Parents, caregivers, and professionals grow stronger together.",
    Icon: UsersRound,
  },
];

export default function Mission2030() {
  return (
    <section aria-labelledby="mission-2030-title" className="px-5 py-14">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-5 flex items-center gap-3 text-sm font-medium text-(--primary)">
          <span aria-hidden="true" className="size-3 rounded-full bg-(--primary)" />
          Our mission to 2030
        </p>

        <div className="overflow-hidden rounded-2xl bg-[#194b32] text-white/80 shadow-[0_24px_60px_rgba(25,75,50,0.12)]">
          <div className="border-b border-white/15 px-7 py-8 sm:px-10 sm:py-10 lg:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d2d9cc]/75 sm:text-sm">
              The future we&apos;re working toward
            </p>
            <h2 id="mission-2030-title" className="mt-3 max-w-3xl text-3xl leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              By 2030, every family has support and every child has room to thrive.
            </h2>
          </div>

          <div className="grid md:grid-cols-3">
            {missionOutcomes2030.map(({ title, description, Icon }, index) => (
              <article
                key={title}
                className={`flex min-h-[280px] flex-col items-start px-7 py-8 sm:px-10 sm:py-10 lg:min-h-[320px] lg:justify-center lg:px-12 ${
                  index > 0 ? "border-t border-white/15 md:border-l md:border-t-0" : ""
                }`}
              >
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" className="mb-5 text-[#c5d2bd]" />
                <h3 className="max-w-[340px] text-3xl leading-[1.05] tracking-[-0.035em] sm:text-4xl lg:text-[2.65rem]">
                  {title}
                </h3>
                <p className="mt-4 max-w-[360px] text-base leading-relaxed text-white/65 sm:text-lg">
                  {description}
                </p>
                {index === 0 && (
                  <Link
                    href="/our-mission"
                    className="group mt-6 inline-flex items-center gap-2 rounded-md bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Learn more
                    <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
