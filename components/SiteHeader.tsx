"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { catalogServices } from "../lib/content";

type NavLink = {
  label: string;
  href: string;
  links?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    links: [
      ...catalogServices.slice(0, 10).map((service) => ({
        label: service.title,
        href: `/services/${service.slug}`,
      })),
      { label: "View all services", href: "/services" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_0_7px_0_rgba(0,0,0,0.17)]">
      {/* Contact strip */}
      <div className="hidden bg-[#0A1F3D] text-white lg:block">
        <div className="mx-auto flex w-full max-w-[1260px] items-center justify-between px-5 py-2 text-[14px] sm:px-8">
          <div className="flex items-center gap-6">
            <a href="tel:+918076569863" className="flex items-center gap-2 transition hover:text-green">
              <PhoneIcon className="h-3.5 w-3.5 text-green" />
              +91 80765 69863
            </a>
            <a href="mailto:taxhabitsolutions@gmail.com" className="flex items-center gap-2 transition hover:text-green">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-green" aria-hidden="true">
                <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
              </svg>
              taxhabitsolutions@gmail.com
            </a>
          </div>
          <div className="flex items-center">
            <span className="text-white/80">A1-228 madhu vihar new delhi dwarka sec 3</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[76px] w-full max-w-[1260px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Tax Habit home">
          <Image
            src="/images/tax-habit-shield.svg"
            alt="Tax Habit"
            width={56}
            height={64}
            priority
            className="h-[60px] w-auto object-contain"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[19px] font-bold text-navy">
              Tax <span className="text-green">Habit</span> Advisory
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-[#666]">
              Small Habit, Big Impact
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.links ? (
              <div key={link.label} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[17px] font-medium text-black transition-colors hover:bg-hero hover:text-navy"
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 w-[300px] rounded-xl border border-navy/10 bg-white py-2 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100">
                  {link.links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-2 px-4 py-2 text-[15px] text-[#333] transition hover:bg-hero hover:text-navy"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3.5 py-2 text-[17px] font-medium text-black transition-colors hover:bg-hero hover:text-navy"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="relative hidden lg:block">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("taxhabit:open-popup"))}
            className="flex items-center gap-2 rounded-[7px] bg-green px-5 py-3 text-[16px] font-medium text-white transition hover:brightness-110"
          >
            Get a Quote
            <PhoneIcon className="h-3.5 w-3.5" />
          </button>
          <span className="absolute left-1/2 top-full h-6 w-px -translate-x-1/2 border-l-2 border-dotted border-green/50" aria-hidden="true" />
          <div className="absolute left-0 right-0 top-[calc(100%+24px)] z-10 flex justify-center">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("taxhabit:open-popup"))}
              className="animate-badge-bob flex items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-4 py-1.5 text-[13px] font-semibold text-white shadow-lg"
            >
              <span className="text-green">&#9733;</span>
              GET GUIDANCE
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-navy lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-navy/10 bg-white px-5 pb-5 pt-2 lg:hidden">
          {navLinks.map((link) => (
            <div key={link.label} className="border-b border-navy/10">
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3 text-[17px] font-medium text-navy"
              >
                {link.label}
                {link.links && <ChevronDown className="h-4 w-4 text-green" />}
              </Link>
              {link.links && (
                <div className="mb-3 grid grid-cols-1 gap-1 border-l-2 border-green/30 pl-3">
                  {(link.label === "Services"
                    ? link.links.filter((item) => item.href !== "/services").slice(0, 6)
                    : link.links
                  ).map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="py-1.5 text-[15px] text-[#444]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              window.dispatchEvent(new Event("taxhabit:open-popup"));
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-[7px] bg-green px-5 py-3 text-[16px] font-medium text-white"
          >
            Get a Quote
            <PhoneIcon className="h-3.5 w-3.5" />
          </button>
        </nav>
      )}
    </header>
  );
}
