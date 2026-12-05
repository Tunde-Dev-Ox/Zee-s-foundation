"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type HeaderProps = {
  variant?: "transparent" | "solid";
};

const navigation = [
  { label: "Home", href: "/" },
  { label: "Our mission", href: "/our-mission" },
  { label: "Our stories", href: "/blog" },
  { label: "Volunteer", href: "/volunteer" },
];

const Header = ({ variant = "solid" }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isTransparent = variant === "transparent";

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const linkClass = "text-sm font-medium text-white/85 transition-colors hover:text-white";

  return (
    <header
      className={`z-50 mx-auto w-full px-4 sm:px-6 ${
        isTransparent
          ? "absolute left-1/2 top-5 -translate-x-1/2"
          : "relative py-3"
      }`}
    >
      <div className="relative mx-auto flex min-h-17 max-w-125 items-center justify-between rounded-md border border-white/10 bg-[#302a25]/85 px-5 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="hidden flex-1 items-center gap-7 md:flex">
          {navigation.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="Zira Childcare Foundation home"
          className="absolute left-5 flex translate-x-0 flex-col items-center leading-none md:left-1/2 md:-translate-x-1/2"
        >
          <Image
            src="/logo.png"
            alt="Zira Childcare Foundation logo"
            width={80}
            height={80}
            className="brightness-0 invert"
          />
        </Link>

        <nav aria-label="More navigation" className="hidden flex-1 items-center justify-end gap-7 md:flex">
          {navigation.slice(2).map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-4 right-4 top-[calc(100%+0.5rem)] mx-auto flex max-w-[840px] flex-col gap-1 rounded-3xl border border-white/10 bg-[#302a25]/95 p-3 text-white shadow-xl backdrop-blur-xl sm:left-6 sm:right-6 md:hidden"
        >
          {[...navigation, { label: "Contact us", href: "/contact" }, { label: "Donate", href: "/donate" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-4 py-3 text-base text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
