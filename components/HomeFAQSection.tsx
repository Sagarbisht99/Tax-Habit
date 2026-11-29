import Link from "next/link";
import FAQAccordion from "./FAQAccordion";
import Reveal from "./Reveal";
import { generalFaqs } from "../lib/content";

export default function HomeFAQSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-4 py-2 text-[14px] font-semibold uppercase tracking-wide text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              FAQ
            </span>
            <h2 className="mt-5 text-[28px] font-bold text-navy sm:text-[36px]">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-[760px] text-[17px] leading-[1.75] text-[#444]">
              Quick answers about GST, income tax, TDS, pricing and how Tax Habit Advisory works.
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <FAQAccordion faqs={generalFaqs} />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green transition hover:gap-3"
          >
            View all FAQs
            <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-green" aria-hidden="true">
              <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
