"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PlayCircleIcon } from "./Icons";
import OpenQuoteButton from "./OpenQuoteButton";

const audienceColumns = [
  ["Startups & MSMEs", "CA Firms"],
  ["GST Practitioners", "Freelancers"],
  ["Business Owners"],
];

export default function Hero() {
  const [heroImage, setHeroImage] = useState("/images/hero-laptop-woman-hd.png");

  return (
    <section id="hero" className="bg-hero">
      <span id="quote" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-end gap-8 px-5 pb-24 pt-12 sm:px-8 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] md:pt-16 lg:min-h-[560px]">
        <div>
          <h1
            className="animate-fade-up max-w-[720px] text-[34px] font-bold leading-[1.2] text-navy sm:text-[42px] md:text-[48px] md:leading-[1.25] lg:text-[52px]"
            style={{ animationDelay: "80ms" }}
          >
            GST Filing, ITR &amp; GST Registration —
            <br />
            <span className="text-green">Made Simple.</span>
          </h1>

          <p
            className="animate-fade-up mt-4 text-[15px] font-semibold uppercase tracking-[0.18em] text-green"
            style={{ animationDelay: "180ms" }}
          >
            Small Habit, Big Impact
          </p>

          <p
            className="animate-fade-up mt-3 max-w-[640px] text-[17px] leading-[1.65] text-black"
            style={{ animationDelay: "260ms" }}
          >
            From your first GST registration to every annual return, Tax Habit Advisory keeps your books
            clean, your filings on time and your business compliant — across India.
          </p>

          <p
            className="animate-fade-up mt-7 text-[20px] font-bold text-black"
            style={{ animationDelay: "340ms" }}
          >
            Our expert team supports &ndash;
          </p>

          <div
            className="animate-fade-up mt-4 grid max-w-[720px] grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3"
            style={{ animationDelay: "420ms" }}
          >
            {audienceColumns.map((column, index) => (
              <ul key={index} className="space-y-2">
                {column.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[16px] text-black">
                    <PlayCircleIcon className="h-[18px] w-[18px] shrink-0 text-navy" />
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-5"
            style={{ animationDelay: "500ms" }}
          >
            <OpenQuoteButton className="inline-flex items-center gap-2 rounded-[7px] bg-green px-7 py-3 text-[17px] font-semibold text-white transition hover:brightness-110">
              Get a Quote &rarr;
            </OpenQuoteButton>
            <Link
              href="/services"
              className="inline-flex items-center text-[16px] font-semibold text-navy transition hover:text-green"
            >
              Explore services &rarr;
            </Link>
          </div>
        </div>

        <div className="animate-fade-in relative flex justify-center md:justify-end md:self-end" style={{ animationDelay: "300ms" }}>
          {/* soft backdrop */}
          <span className="pointer-events-none absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-green/15 to-[#DCEBFA] animate-soft-pulse" aria-hidden="true" />
          <span className="pointer-events-none absolute right-2 top-6 h-[240px] w-[240px] rounded-full border-2 border-dashed border-navy/15 animate-orbit" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 rounded-full border-[6px] border-green/20" aria-hidden="true" />

          {/* floating price card */}
          <div className="animate-bob absolute left-0 top-10 z-20 hidden rounded-xl border border-green/20 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-[13px] font-medium text-[#666]">GST &amp; ITR filing from</p>
            <p className="text-[22px] font-bold leading-tight text-green">
              &#8377;999<span className="text-[15px] font-medium text-navy"> onwards</span>
            </p>
          </div>

          {/* floating trust card */}
          <div className="animate-float absolute bottom-8 right-0 z-20 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-green" aria-hidden="true">
                <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 7.7l5.4-.8z" />
              </svg>
            </span>
            <span>
              <span className="block text-[14px] font-bold text-navy">600+ clients</span>
              <span className="block text-[10px] text-[#666]">trust our team</span>
            </span>
          </div>

          <div className="animate-float relative z-10">
            <Image
              src={heroImage}
              alt="Tax Habit bookkeeper ready to help with your accounts"
              width={1359}
              height={1653}
              sizes="(max-width: 767px) 90vw, 400px"
              priority
              onError={() => setHeroImage("/images/hero-laptop-woman.png")}
              className="h-auto w-full max-w-[400px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
