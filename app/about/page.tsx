import { pageMetadata } from "../../lib/seo";
import CountUp from "../../components/CountUp";
import Image from "next/image";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";
import OpenQuoteButton from "../../components/OpenQuoteButton";

export const metadata = pageMetadata({
  title: "About Tax Habit Advisory | Accounting Firm in Dwarka, Delhi",
  description:
    "Meet Tax Habit Advisory, a Delhi-based accounting firm helping Indian startups and MSMEs with GST filing, income tax returns, TDS, bookkeeping and business advisory. Small Habit, Big Impact.",
  path: "/about",
});

const values = [
  {
    title: "Accuracy first",
    description: "Every filing is checked against source documents before submission, so you stay compliant.",
    icon: "M9 16.2l-3.5-3.5-1.4 1.4L9 19 20 8l-1.4-1.4z",
  },
  {
    title: "Complete transparency",
    description: "Clear processes, honest advice and regular updates — no surprises at filing time.",
    icon: "M12 2l8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z",
  },
  {
    title: "Always on time",
    description: "We track every GST, ITR and TDS deadline so your business never faces avoidable penalties.",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm1 4h-2v6l5 3 1-1.7-4-2.3z",
  },
  {
    title: "Expert team",
    description: "Experienced accountants and tax consultants who understand Indian businesses.",
    icon: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
  },
];

const stats = [
  { value: "9+", label: "Year of Success" },
  { value: "600+", label: "Happy client" },
  { value: "1,100+", label: "Completed Project" },
  { value: "250k+", label: "Hours of Experience" },
  { value: "20+", label: "Software Used" },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="About Us"
          title="Accounting that helps Indian businesses grow"
          subtitle="Tax Habit is an Indian accounting firm making GST, income tax and compliance simple, accurate and affordable for every business."
        />

        <section className="bg-white py-20">
          <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-2">
            <Image
              src="/images/why-indian.jpg"
              alt="Tax Habit accountant reviewing financial reports"
              width={736}
              height={414}
              className="h-auto w-full rounded-2xl object-cover shadow-sm"
            />
            <div>
              <span className="mb-4 block h-1 w-12 rounded-full bg-green" aria-hidden="true" />
              <h2 className="text-[30px] font-bold leading-tight text-navy sm:text-[36px]">Who we are</h2>
              <p className="mt-5 text-[17px] leading-[1.75] text-[#333]">
                Tax Habit was built around a simple idea — Indian businesses deserve accounting support
                that is reliable, transparent and easy to understand. Today we help startups, MSMEs and
                growing companies manage their GST, income tax, TDS and bookkeeping in one place.
              </p>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#333]">
                Our team combines experienced accountants with modern tools, so your records stay clean,
                your filings stay on time and your decisions are backed by clear numbers.
              </p>
              <OpenQuoteButton className="mt-7 inline-flex rounded-[7px] bg-green px-6 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                Work with us
              </OpenQuoteButton>
            </div>
          </div>
        </section>

        <section className="bg-[#F7FAFD] py-20">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <h2 className="text-center text-[30px] font-bold text-navy sm:text-[36px]">What we stand for</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <article key={value.title} className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-green" aria-hidden="true">
                      <path d={value.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold text-navy">{value.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.65] text-[#444]">{value.description}</p>
                </article>
              ))}
            </div>

            <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-navy/10 bg-white px-4 py-6 text-center shadow-sm">
                  <CountUp value={stat.value} className="text-[30px] font-bold leading-none text-navy" />
                  <p className="mt-3 text-[15px] font-medium text-[#333]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 text-center sm:px-8">
            <h2 className="text-[28px] font-bold text-navy sm:text-[34px]">Ready to simplify your compliance?</h2>
            <p className="mx-auto mt-4 max-w-[650px] text-[17px] text-[#444]">
              Talk to our team about your GST, ITR or bookkeeping requirements and get a clear plan forward.
            </p>
            <OpenQuoteButton className="mt-7 inline-flex rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
              Schedule a call
            </OpenQuoteButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
