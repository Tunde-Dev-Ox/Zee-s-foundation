import Image from "next/image";
import Link from "next/link";
import FooterLandscape from "./FooterLandscape";
import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

const linkGroups = [
  {
    title: "Take action",
    links: [
      { label: "Give", href: "/donate" },
      { label: "Join our community", href: "/become-a-member" },
      { label: "Volunteer with us", href: "/volunteer" },
      // { label: "Support a family", href: "/donate" },
      // { label: "Share our mission", href: "/our-mission" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Become a member", href: "/become-a-member" },
      { label: "Access care", href: "/become-a-member" },
      { label: "Partner with us", href: "/contact" },
    ],
  },
  {
    title: "Get to know us",
    links: [
      // { label: "Our work", href: "/our-mission" },
      { label: "Our approach", href: "/our-mission" },
      // { label: "Meet the founder", href: "/the-team" },
      { label: "Meet the team", href: "/the-team" },
      { label: "Stories & updates", href: "/blog" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Help center", href: "/contact" },
      { label: "Invite a speaker", href: "/contact" },
      // { label: "Partnerships", href: "/contact" },
      { label: "Careers", href: "/contact" },
    ],
  },
];

const socialLinks = [
  { label: "Facebook", Icon: FaFacebookF, href: "https://facebook.com/zirachildcarefoundation" },
  { label: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/zira_childcare_foundation/" },
];

const Footer = () => (
  <footer className="relative isolate overflow-hidden bg-[#0e3326] text-[#f3efe4]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18] [background-image:radial-gradient(rgba(236,227,205,0.55)_0.6px,transparent_0.7px)] [background-size:5px_5px]"
    />
    <FooterLandscape />

    <div className="mx-auto max-w-[1700px] px-6 pb-[250px] pt-12 sm:px-10 sm:pt-16 lg:px-14 lg:pt-[4.5rem]">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_repeat(4,minmax(0,1fr))] lg:gap-x-10">
        <div className="max-w-[260px]">
          <div className="inline-flex items-center gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} className="brightness-0 invert" />
            <span className="text-xl font-semibold tracking-[0.18em]">ZIRA</span>
          </div>
          <p className="mt-5 max-w-[230px] text-sm italic leading-relaxed text-[#d4d8cb]">
            Every child&apos;s story deserves to be told. Every family deserves support.
          </p>
          <ul className="mt-6 flex items-center gap-3" aria-label="Social media">
            {socialLinks.map(({ label, Icon, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={`Visit Zira on ${label}`}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 text-[#f3efe4] transition-colors hover:border-[#d8c49b] hover:bg-white/10 hover:text-white"
                >
                  <Icon size={15} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {linkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d7c69f]">
              {group.title}
            </h2>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#e5e4dc]/80 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5d4ad]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-12 border-t border-white/20 pt-6 sm:mt-14 sm:pt-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#eee7d8]/85 sm:text-sm">
            <Link className="transition-colors hover:text-white" href="/privacy-policy">Privacy policy</Link>
            <span aria-hidden="true" className="text-[#d7c69f]">•</span>
            <Link className="transition-colors hover:text-white" href="/contact">Responsible disclosure process</Link>
          </div>

          <div
            role="img"
            aria-label="Currency display: Nigerian naira"
            className="flex h-11 w-fit min-w-[190px] items-center justify-between gap-5 rounded-md border border-white/25 bg-white/5 px-4 text-sm text-[#f3efe4]"
          >
            <span>Nigerian naira</span>
            <span aria-hidden="true" className="border-x-[7px] border-t-[9px] border-x-transparent border-t-[#d7c69f]" />
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white/90">Zira Childcare Foundation is a nonprofit organization.</p>
            <p className="mt-2 max-w-[850px] text-xs leading-relaxed text-[#d7d9d1]/70 sm:text-sm">
              © {new Date().getFullYear()} Zira Childcare Foundation. All rights reserved.<br />We support children with special needs and the families who care for them across Africa.<br/> For organization, donation, or partnership enquiries, please contact us through our{" "}
              <Link href="/contact" className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-white">
                contact page
              </Link>.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2" aria-label="Foundation values">
            <span className="rounded-full border border-white/20 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#e5dfd0]">Zira Foundation</span>
            <span className="rounded-full border border-white/20 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#e5dfd0]">Care · Support</span>
            <span className="rounded-full border border-white/20 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#e5dfd0]">Every child</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
