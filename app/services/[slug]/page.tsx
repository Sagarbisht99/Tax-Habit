import type { Metadata } from "next";
import CountUp from "../../../components/CountUp";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FAQAccordion from "../../../components/FAQAccordion";
import JsonLd from "../../../components/JsonLd";
import OpenQuoteButton from "../../../components/OpenQuoteButton";
import Footer from "../../../components/Footer";
import Breadcrumb from "../../../components/Breadcrumb";
import SiteHeader from "../../../components/SiteHeader";
import { catalogServices, getService, stats } from "../../../lib/content";

export function generateStaticParams() {
  return catalogServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return {
    title: service ? service.title : "Service",
    description: service?.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: service?.title ?? "Service",
      description: service?.description,
      url: `/services/${slug}`,
      images: service ? [service.image] : undefined,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = catalogServices.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: { "@type": "AccountingService", name: "Tax Habit Advisory", url: "https://taxhabit.in" },
          areaServed: { "@type": "Country", name: "India" },
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: service.price.replace(/[^\d.]/g, "") || "0",
            description: service.priceUnit,
          },
        }}
      />
      <main>
        <section className="bg-hero py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <Breadcrumb />

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-3 py-1 text-[14px] font-semibold text-green">
                  Service {String(service.number).padStart(2, "0")}
                </span>
                <h1 className="mt-5 text-[32px] font-bold leading-[1.15] text-navy sm:text-[42px]">
                  {service.title}
                </h1>
                <p className="mt-5 max-w-[580px] text-[17px] leading-[1.8] text-[#333]">
                  {service.description}
                </p>
                <p className="mt-3 text-[15px] font-semibold uppercase tracking-[0.16em] text-green">
                  Small Habit, Big Impact
                </p>
                <p className="mt-3 text-[16px] font-medium text-navy">
                  Starting at <span className="text-[20px] font-bold text-green">{service.price}</span>{" "}
                  <span className="text-[14px] text-[#666]">({service.priceUnit})</span>
                </p>
                <OpenQuoteButton className="mt-7 inline-flex items-center gap-2 rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                  Talk to a Consultant
                </OpenQuoteButton>
              </div>

              <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-lg">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={400}
                  height={260}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-navy/10 bg-white px-5 py-7 shadow-sm md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <CountUp value={stat.value} className="text-[26px] font-bold leading-none text-navy sm:text-[30px]" />
                  <p className="mt-2 text-[14px] text-[#555]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <h2 className="text-[28px] font-bold text-navy sm:text-[34px]">What&apos;s included</h2>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.75] text-[#444]">
                Tax Habit Advisory (www.taxhabit.in) makes {service.title.toLowerCase()} simple, transparent
                and affordable for businesses across India.
              </p>
              <ul className="mt-7 space-y-4">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[17px] leading-[1.6] text-[#333]">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 fill-green" aria-hidden="true">
                      <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20 8l-1.4-1.4z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hover-lift self-start rounded-2xl bg-navy p-8 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-green" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M4 13v-2a8 8 0 0 1 16 0v2M3 13h3v6H5a2 2 0 0 1-2-2zM18 13h3v4a2 2 0 0 1-2 2h-1z" />
                </svg>
              </span>
              <h2 className="mt-5 text-[24px] font-bold sm:text-[28px]">Ready to get started?</h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-white/80">
                Share your requirement and our team will prepare a clear plan, document checklist and quote.
              </p>

              <ul className="mt-6 space-y-3">
                {["Free 15-minute consultation", "Clear document checklist", "Quote before work begins"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[15px] text-white/85">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-green" aria-hidden="true">
                      <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20 8l-1.4-1.4z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl bg-white/10 p-4">
                <p className="text-[13px] text-white/70">Starting at</p>
                <p className="mt-1 text-[26px] font-bold">
                  <span className="text-green">{service.price}</span>{" "}
                  <span className="text-[13px] font-medium text-white/70">({service.priceUnit})</span>
                </p>
              </div>

              <OpenQuoteButton className="mt-6 w-full rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                Request a callback
              </OpenQuoteButton>
              <p className="mt-4 text-center text-[14px] text-white/70">
                or call <span className="font-semibold text-white">+91 80765 69863</span>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-4 py-2 text-[14px] font-semibold uppercase tracking-wide text-green">
                <span className="h-1.5 w-1.5 rounded-full bg-green" />
                FAQ
              </span>
              <h2 className="mt-5 text-[28px] font-bold text-navy sm:text-[34px]">
                Frequently Asked Questions
              </h2>
              <p className="mx-auto mt-3 max-w-[700px] text-[16px] text-[#555]">
                Answers to the questions we hear most often about {service.title.toLowerCase()}.
              </p>
            </div>
            <div className="mt-10">
              <FAQAccordion faqs={service.faqs} />
            </div>
          </div>
        </section>

        <section className="bg-[#F7FAFD] py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <h2 className="text-[26px] font-bold text-navy sm:text-[32px]">Other services</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="hover-lift group flex items-center gap-4 rounded-xl border border-navy/10 bg-white p-4"
                >
                  <Image src={item.image} alt="" width={64} height={48} className="h-12 w-16 rounded-lg object-cover" />
                  <span>
                    <span className="block text-[16px] font-bold text-navy group-hover:text-green">
                      {item.title}
                    </span>
                    <span className="block text-[13px] text-[#666]">Service {String(item.number).padStart(2, "0")}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
