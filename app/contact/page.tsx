import { pageMetadata } from "../../lib/seo";
import CountUp from "../../components/CountUp";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import Footer from "../../components/Footer";
import Breadcrumb from "../../components/Breadcrumb";
import OpenQuoteButton from "../../components/OpenQuoteButton";
import SiteHeader from "../../components/SiteHeader";

export const metadata = pageMetadata({
  title: "Contact Tax Habit Advisory | Dwarka, New Delhi",
  description:
    "Contact Tax Habit Advisory at A1-228 madhu vihar new delhi dwarka sec 3 for GST, ITR, TDS and bookkeeping support. Call +91 80765 69863 or book a free consultation.",
  path: "/contact",
});

const stats = [
  {
    value: "850+",
    label: "Businesses Served",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  },
  {
    value: "12+ Years",
    label: "Experience",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  },
  {
    value: "24x7",
    label: "Customer Support",
    icon: "M4 14v-3a8 8 0 0 1 16 0v3M3 14h3v6H5a2 2 0 0 1-2-2zM18 14h3v4a2 2 0 0 1-2 2h-1z",
  },
];

const reasons = [
  {
    title: "Business Registration",
    description: "Company incorporation, LLP, partnership and startup registrations.",
    icon: "M4 21V5h10l6 6v10zM14 5v6h6M8 13h8M8 17h8",
  },
  {
    title: "Tax Compliance",
    description: "Income Tax, GST, TDS and TCS filing and reconciliation support.",
    icon: "M6 3h12v18H6zM9 7h6M9 11h6M9 15h4",
  },
  {
    title: "Corporate Compliance",
    description: "RoC, MCA and event-based statutory filing assistance.",
    icon: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
  },
  {
    title: "Financial Documentation",
    description: "Project reports, CMA data, valuation and funding documentation.",
    icon: "M5 3h9l5 5v13H5zM14 3v5h5M8 13h8M8 17h8",
  },
  {
    title: "Business Consultancy",
    description: "Practical guidance on registrations, compliance and business requirements.",
    icon: "M12 3a7 7 0 0 0-4 12.7V19h8v-3.3A7 7 0 0 0 12 3zM9 22h6",
  },
];

const contactCards = [
  { title: "Address", lines: ["Tax Habit Advisory", "A1-228 madhu vihar new delhi dwarka sec 3"], icon: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
  { title: "Call us", lines: ["+91 80765 69863", "+91 80765 69863"], icon: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1z" },
  { title: "Email us", lines: ["taxhabitsolutions@gmail.com", "taxhabitsolutions@gmail.com"], icon: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="bg-hero py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <Breadcrumb />

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div>
                <h1 className="max-w-[560px] text-[32px] font-bold leading-[1.15] text-black sm:text-[44px]">
                  Let&apos;s Discuss Your Business Requirements
                </h1>
                <p className="mt-5 max-w-[560px] text-[17px] leading-[1.8] text-[#444]">
                  Our team is ready to understand your business needs and guide you on the right taxation,
                  compliance, registration or financial documentation support. Tax Habit is built for
                  Indian businesses of every size.
                </p>
                <OpenQuoteButton className="mt-7 inline-flex items-center gap-2 rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                  Book Free Consultation
                  <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
                    <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                  </svg>
                </OpenQuoteButton>

                <div className="mt-9 grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green/10">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 text-green" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={stat.icon} />
                        </svg>
                      </span>
                      <span>
                        <CountUp value={stat.value} className="block text-[17px] font-bold text-navy" />
                        <span className="block text-[13px] text-[#555]">{stat.label}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image with floating contact cards */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/images/contact.jpg"
                    alt="Business contact and support concept"
                    width={1200}
                    height={800}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="absolute -right-2 top-2 hidden w-[210px] rounded-xl bg-white p-3 shadow-lg sm:block lg:-right-4">
                  <p className="flex items-center gap-2 text-[14px] font-bold text-navy">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-green" aria-hidden="true">
                      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1z" />
                    </svg>
                    Call Us
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-navy">+91 80765 69863</p>
                  <p className="text-[10px] text-[#666]">Mon - Sat: 9:30 AM - 7:00 PM</p>
                </div>

                <div className="absolute right-0 top-1/2 hidden w-[215px] -translate-y-1/2 rounded-xl bg-white p-3 shadow-lg sm:block lg:-right-4">
                  <p className="flex items-center gap-2 text-[14px] font-bold text-navy">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-green" aria-hidden="true">
                      <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6" />
                    </svg>
                    Email Us
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-navy">taxhabitsolutions@gmail.com</p>
                  <p className="text-[10px] text-[#666]">We reply within 24 hours</p>
                </div>

                <div className="absolute -bottom-3 right-2 hidden rounded-xl bg-white p-3 shadow-lg sm:block lg:-right-4">
                  <p className="text-[14px] font-bold text-navy">Schedule Consultation</p>
                  <p className="mt-1 text-[13px] text-[#555]">Book a free consultation with our experts</p>
                  <Link href="#inquiry" className="mt-1 inline-block text-[13px] font-semibold text-green">
                    BOOK NOW &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form + reasons */}
        <section id="inquiry" className="bg-white py-16">
          <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />

            <div>
              <h2 className="text-[26px] font-bold text-navy sm:text-[30px]">Why Businesses Contact Us</h2>
              <div className="mt-7 space-y-6">
                {reasons.map((reason) => (
                  <div key={reason.title} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F7FC]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-green" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={reason.icon} />
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-black">{reason.title}</h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#555]">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact details + map */}
        <section className="bg-[#F7FAFD] py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <h2 className="text-center text-[28px] font-bold text-navy sm:text-[34px]">Our Contact Details</h2>
            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {contactCards.map((card) => (
                <div key={card.title} className="flex min-w-0 items-center gap-4 rounded-xl border border-navy/10 bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green/10">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-green" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={card.icon} />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-navy">{card.title}</h3>
                    {card.lines.map((line) => (
                      <p key={line} className="break-all text-[15px] text-[#444]">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-8 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm">
              <iframe
                title="Tax Habit Advisory location - A1-228 madhu vihar new delhi dwarka sec 3"
                src="https://maps.google.com/maps?q=A1-228%20madhu%20vihar%20new%20delhi%20dwarka%20sec%203&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="380"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full border-0"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 px-4 py-3 shadow-md backdrop-blur sm:right-auto sm:max-w-[420px]">
                <p className="text-[13px] font-bold text-navy">Tax Habit Advisory</p>
                <p className="mt-0.5 text-[14px] text-[#444]">A1-228 madhu vihar new delhi dwarka sec 3</p>
              </div>
            </div>
            <p className="mt-4 text-center text-[15px] text-[#555]">
              Visit us at A1-228 madhu vihar new delhi dwarka sec 3.{" "}
              <a
                href="https://www.google.com/maps/search/?api=1&query=A1-228%20madhu%20vihar%20new%20delhi%20dwarka%20sec%203"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-green hover:underline"
              >
                Get directions &rarr;
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
