import { pageMetadata } from "../../lib/seo";
import CountUp from "../../components/CountUp";
import Link from "next/link";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ServicesGrid from "../../components/ServicesGrid";
import OpenQuoteButton from "../../components/OpenQuoteButton";
import SiteHeader from "../../components/SiteHeader";
import { catalogServices, stats } from "../../lib/content";

export const metadata = pageMetadata({
  title: "Accounting & Compliance Services in Delhi | Tax Habit",
  description:
    "Explore 18 accounting and compliance services in Delhi: GST return filing from Rs.999, GST registration, ITR, TDS, bookkeeping, company incorporation and advisory support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="What we do"
          title="Services built for Indian businesses"
          subtitle="From GST registration to yearly ITR filing, Tax Habit Advisory handles your accounting, compliance and business advisory needs — Small Habit, Big Impact."
        />

        {/* Numbers strip */}
        <section className="bg-white pb-4">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-navy/10 bg-white px-5 py-8 shadow-sm md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <CountUp value={stat.value} className="text-[28px] font-bold leading-none text-navy sm:text-[32px]" />
                  <p className="mt-2 text-[14px] font-medium text-[#555] sm:text-[15px]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All services */}
        <section id="all-services" className="scroll-mt-28 bg-[#F7FAFD] py-14">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-[28px] font-bold text-navy sm:text-[34px]">All Services</h2>
                <p className="mt-2 text-[16px] text-[#555]">
                  {catalogServices.length} services — click any card to know more.
                </p>
              </div>
            </div>

            <ServicesGrid />
            <div className="mt-14 rounded-2xl bg-navy p-8 text-center">
              <p className="text-[20px] font-bold text-white sm:text-[24px]">Starting at &#8377;999 for GST return filing.</p>
              <p className="mt-2 text-[15px] text-white/70">Small Habit, Big Impact — www.taxhabit.in</p>
              <OpenQuoteButton className="mt-5 inline-flex rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                Get a free quote
              </OpenQuoteButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
