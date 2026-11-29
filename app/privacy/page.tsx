import { pageMetadata } from "../../lib/seo";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";

export const metadata = pageMetadata({
  title: "Privacy Policy | Tax Habit Advisory",
  description:
    "Learn how Tax Habit Advisory collects, uses, shares and protects the personal and business information you share with us.",
  path: "/privacy",
});

const sections = [
  {
    title: "Information We Collect",
    body: "We collect details you share with us such as your name, email address, phone number, business information and documents required for GST, income tax, TDS or bookkeeping services.",
  },
  {
    title: "How We Use Your Information",
    body: "Your information is used to deliver requested services, communicate updates, respond to enquiries and improve our website experience. We do not sell your personal data.",
  },
  {
    title: "Data Security",
    body: "We use reasonable technical and organisational measures to protect shared documents and personal information from unauthorised access, loss or misuse.",
  },
  {
    title: "Sharing of Information",
    body: "We share information only with our internal team handling your work, or with authorities where required for filings and registrations. We may use trusted service providers to operate our website and communication tools.",
  },
  {
    title: "Cookies",
    body: "Our website may use basic cookies to improve browsing and remember preferences. You can disable cookies in your browser settings at any time.",
  },
  {
    title: "Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information by writing to us. We will respond within a reasonable time, subject to legal record-keeping requirements.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Legal"
          title="Privacy Policy"
          subtitle="We respect your privacy. This policy explains what information we collect and how we use it."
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
                For privacy-related requests, contact us at{" "}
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
