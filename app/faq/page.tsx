import { pageMetadata } from "../../lib/seo";
import Link from "next/link";
import FAQAccordion from "../../components/FAQAccordion";
import JsonLd from "../../components/JsonLd";
import OpenQuoteButton from "../../components/OpenQuoteButton";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";
import { generalFaqs } from "../../lib/content";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions | GST, ITR & TDS",
  description:
    "Find answers about GST filing, ITR, TDS, bookkeeping pricing, required documents and filing timelines from Tax Habit Advisory's frequently asked questions.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: generalFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <main>
        <PageHero
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Answers to the questions business owners ask us most about GST, income tax, TDS and our services."
        />

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <FAQAccordion faqs={generalFaqs} />

            <div className="mt-12 rounded-2xl bg-hero p-8 text-center">
              <h2 className="text-[24px] font-bold text-navy sm:text-[28px]">Still have a question?</h2>
              <p className="mx-auto mt-3 max-w-[600px] text-[16px] leading-[1.7] text-[#444]">
                Our team is happy to help. Talk to a consultant at taxhabit.in — Small Habit, Big Impact.
              </p>
              <OpenQuoteButton className="mt-6 inline-flex rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                Contact us
              </OpenQuoteButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
