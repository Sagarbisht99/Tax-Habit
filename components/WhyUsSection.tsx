import Image from "next/image";
import CountUp from "./CountUp";
import { ArrowRightIcon } from "./Icons";

const points = [
  "Dedicated accounting team for your GST, ITR and TDS compliance",
  "Expert advice to claim eligible Input Tax Credit and maximize tax savings",
  "Skilled accountants with real-time Tally and QuickBooks reporting",
  "On-time filings with quick turnaround and complete documentation",
];

const stats = [
  { value: "9+", label: "Year of Success" },
  { value: "600+", label: "Happy client" },
  { value: "1,100+", label: "Completed Project" },
  { value: "250k+", label: "Hours of Experience" },
  { value: "20+", label: "Software Used" },
];

export default function WhyUsSection() {
  return (
    <section id="why-tax-habit" className="scroll-mt-28 bg-[#F7FAFD] py-20">
      <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Photo */}
          <div className="relative">
            <span className="absolute -left-4 -top-4 hidden h-28 w-28 rounded-2xl border-[6px] border-navy/10 md:block" aria-hidden="true" />
            <Image
              src="/images/why-tax-habit.jpg"
              alt="Why choose Tax Habit Advisory for your accounting and compliance"
              width={650}
              height={350}
              className="relative h-auto w-full rounded-2xl object-cover shadow-sm"
            />
            <span className="absolute -bottom-4 -right-4 hidden h-28 w-28 rounded-2xl border-[6px] border-green/15 md:block" aria-hidden="true" />
          </div>

          {/* Content */}
          <div>
            <span className="mb-4 block h-1 w-12 rounded-full bg-green" aria-hidden="true" />
            <h2 className="text-[30px] font-bold leading-tight text-navy sm:text-[36px]">
              Why Tax Habit?
            </h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.75] text-[#333]">
              We help Indian businesses stay compliant and grow with customized GST, tax and accounting
              solutions that make financial decisions simpler. Our team combines expertise with technology
              to deliver accurate, on-time and affordable services.
            </p>

            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[17px] leading-[1.6] text-[#252525]">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 fill-green" aria-hidden="true">
                    <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20 8l-1.4-1.4z" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>

            <a
              href="#quote"
              className="mt-8 inline-flex items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green"
            >
              Know more
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-navy/10 bg-white px-4 py-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <CountUp value={stat.value} className="text-[30px] font-bold leading-none text-navy" />
              <p className="mt-3 text-[15px] font-medium text-[#333]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
