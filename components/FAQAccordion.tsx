"use client";

import { useState } from "react";
import { ChevronDown } from "./Icons";
import type { FAQ } from "../lib/content";

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4 md:grid-cols-2">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="rounded-xl border border-navy/10 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            aria-expanded={open === index}
            className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
          >
            <span className="text-[16px] font-semibold leading-snug text-navy">{faq.question}</span>
            <ChevronDown
              className={`mt-0.5 h-4 w-4 shrink-0 text-green transition-transform duration-300 ${
                open === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {open === index && (
            <p className="animate-fade-in border-t border-navy/10 px-5 py-4 text-[15px] leading-[1.75] text-[#444]">
              {faq.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
