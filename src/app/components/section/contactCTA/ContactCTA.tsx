import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section aria-labelledby="contact-cta-title" className="bg-[#0e3326] py-10 text-(--tertiary) px-5">
      <div className="mx-auto max-w-[1120px] py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <h2 id="contact-cta-title" className="text-5xl leading-none tracking-[-0.045em] sm:text-6xl lg:text-7xl text-white/80">
              Get in touch.
            </h2>
          </div>
        </div>

        <div className="relative isolate min-h-[440px] overflow-hidden rounded-2xl bg-[#425447] sm:min-h-[520px] lg:min-h-[600px]">
          <Image
            src="https://images.pexels.com/photos/11369185/pexels-photo-11369185.jpeg"
            alt="A caregiver sharing a joyful moment with a child"
            fill
            sizes="100vw"
            className="-z-20 object-cover object-[center_30%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

          <div className="absolute bottom-5 left-5 right-5 max-w-[530px] rounded-2xl bg-[#f8f4ea] p-6 text-[#183b2b] shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:bottom-8 sm:left-8 sm:p-8 lg:bottom-10 lg:left-10">
            <p className="text-base leading-relaxed sm:text-lg">
              Have a question, a story to share, or want to support families raising children with special needs? We&apos;d love to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6d7668]">
                Let&apos;s build a more supportive community
              </span>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-md border border-(--primary) px-5 py-3 text-sm font-semibold text-(--primary) transition-colors focus-visible:outline-offset-3 focus-visible:outline-[#173b2d]"
              >
                Contact us
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
