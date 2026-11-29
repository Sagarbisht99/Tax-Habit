import { pageMetadata } from "../../lib/seo";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Tax Habit Advisory",
  description:
    "Read the terms governing the use of Tax Habit Advisory's website, accounting, tax filing and compliance services.",
  path: "/terms",
});

const sections = [
  {
    title: "Introduction",
    body: "By using the Tax Habit website or engaging our accounting and compliance services, you agree to these terms. Please read them carefully before sharing any information or making a payment.",
  },
  {
    title: "Our Services",
    body: "We provide GST return filing, GST registration, income tax return filing, TDS returns, bookkeeping, company incorporation and related consultancy services. The exact scope of work, documents required and delivery timelines are communicated to each client before engagement.",
  },
  {
    title: "Fees & Payment",
    body: "Service fees are shared in advance and may change for additional work outside the agreed scope. Indicative prices on the website (such as GST filing starting at ₹999) are subject to the final scope confirmation. Fees must be paid through the agreed payment method.",
  },
  {
    title: "Client Responsibilities",
    body: "Clients must provide complete, accurate and timely documents and information. Delays or errors in shared data may affect filing timelines. Clients are responsible for confirming the accuracy of information submitted to authorities.",
  },
  {
    title: "Confidentiality",
    body: "All documents and business information shared with us are treated as confidential. We use them only to deliver the requested services and do not disclose them to third parties except where required by law.",
  },
  {
    title: "Limitation of Liability",
    body: "Our services are limited to the scope agreed in writing. We are not liable for penalties arising from incomplete or incorrect information supplied by the client, or from changes in law beyond our reasonable control.",
  },
  {
    title: "Termination",
    body: "Either party may end the engagement with written notice. Work completed up to the date of termination remains payable, and already filed returns or registrations cannot be reversed.",
  },
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Legal"
          title="Terms & Conditions"
          subtitle="Please read these terms before using our website or availing any of our accounting and compliance services."
        />
        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8">
            <p className="text-[15px] text-[#666]">Last updated: 28 November 2026</p>
            <div className="mt-10 space-y-9">
              {sections.map((section, index) => (
                <div key={section.title}>
                  <h2 className="text-[20px] font-bold text-navy">
                    {index + 1}. {section.title}
                  </h2>
                  <p className="mt-3 text-[17px] leading-[1.8] text-[#333]">{section.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 rounded-xl bg-hero p-6">
              <p className="text-[16px] text-[#333]">
                Questions about these terms? Write to us at{" "}
                <a href="mailto:taxhabitsolutions@gmail.com" className="font-semibold text-green">
                  taxhabitsolutions@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
