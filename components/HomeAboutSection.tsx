import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function HomeAboutSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <span className="absolute -left-4 -top-4 hidden h-28 w-28 rounded-2xl border-[6px] border-green/20 md:block" aria-hidden="true" />
            <Image
              src="/images/why-indian.jpg"
              alt="Tax Habit accountant at work"
              width={736}
              height={414}
              className="hover-lift relative h-auto w-full rounded-2xl object-cover shadow-sm"
            />
            <span className="absolute -bottom-4 -right-4 hidden h-28 w-28 rounded-2xl border-[6px] border-navy/10 md:block" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <span className="mb-4 block h-1 w-12 rounded-full bg-green" aria-hidden="true" />
            <h2 className="text-[30px] font-bold leading-tight text-navy sm:text-[36px]">About Tax Habit</h2>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.75] text-[#333]">
              We are an Indian accounting firm helping startups, MSMEs and growing businesses stay compliant
              with GST, income tax, TDS and bookkeeping. Our team combines expert knowledge with digital
              tools to make every filing accurate, on time and affordable.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "9+ years of experience",
                "600+ happy clients",
                "Pan-India remote support",
                "Dedicated expert team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[16px] font-medium text-navy">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-green" aria-hidden="true">
                    <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20 8l-1.4-1.4z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green transition hover:gap-3"
            >
              More about us
              <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-green" aria-hidden="true">
                <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
