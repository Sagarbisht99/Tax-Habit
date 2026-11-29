import Image from "next/image";
import Link from "next/link";
import OpenQuoteButton from "./OpenQuoteButton";
import Reveal from "./Reveal";
import { businessServices } from "../lib/content";

const cities = [
  "Entire Delhi",
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Ahmedabad",
  "Kolkata",
  "Indore",
  "& other cities",
];

const delhiAreas = [
  "New Delhi",
  "Old Delhi",
  "Dwarka",
  "Rohini",
  "Saket",
  "Vasant Kunj",
  "Karol Bagh",
  "Lajpat Nagar",
  "Gurugram",
  "Noida",
  "Ghaziabad",
  "Faridabad",
];

export default function BusinessServicesSection() {
  return (
    <section id="business-services">
      {/* Intro + coverage */}
      <div className="bg-hero py-16">
        <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-4 py-2 text-[14px] font-semibold uppercase tracking-wide text-green">
                <span className="h-1.5 w-1.5 rounded-full bg-green" />
                Serving businesses across India &amp; Entire Delhi
              </span>
              <h2 className="mt-6 text-[32px] font-bold leading-[1.15] text-navy sm:text-[42px]">
                Professional Business Services, Wherever You Are
              </h2>
              <p className="mt-5 max-w-[580px] text-[17px] leading-[1.8] text-[#333]">
                Tax Habit provides business consultancy, taxation and corporate compliance services to
                clients across India through online consultations, digital documentation and remote
                coordination.
              </p>
              <p className="mt-4 max-w-[580px] text-[17px] leading-[1.8] text-[#333]">
                Whether your business is in <strong>Entire Delhi</strong>, Mumbai, Bengaluru, Hyderabad,
                Pune, Chennai, Ahmedabad, Kolkata, Indore or any other city, you can access our services
                without the need to visit our office.
              </p>
              <OpenQuoteButton className="mt-7 inline-flex items-center gap-2 rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
                Talk to a Business Consultant
                <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
                  <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                </svg>
              </OpenQuoteButton>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-lg sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green/10">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-green" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                </svg>
              </span>
              <h3 className="mt-4 text-[20px] font-bold text-navy">Pan-India Service Coverage</h3>
              <p className="mt-1 text-[15px] text-[#555]">
                Online consultations &middot; Digital documentation &middot; Remote coordination
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {cities.map((city) => (
                  <span
                    key={city}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[14px] font-medium ${
                      city === "Entire Delhi"
                        ? "border-green bg-green text-white"
                        : "border-navy/15 bg-white text-navy"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                    </svg>
                    {city}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-navy/10 pt-6 text-center">
                <div>
                  <p className="text-[17px] font-bold text-navy">Online</p>
                  <p className="text-[13px] text-[#666]">Consultations</p>
                </div>
                <div>
                  <p className="text-[17px] font-bold text-navy">Digital</p>
                  <p className="text-[13px] text-[#666]">Documentation</p>
                </div>
                <div>
                  <p className="text-[17px] font-bold text-navy">Remote</p>
                  <p className="text-[13px] text-[#666]">Coordination</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Delhi focus */}
      <div className="bg-white py-16">
        <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="text-[28px] font-bold text-navy sm:text-[34px]">Serving Entire Delhi &amp; NCR</h2>
              <p className="mx-auto mt-4 max-w-[760px] text-[17px] leading-[1.7] text-[#444]">
                From central Delhi to every neighbourhood and across the NCR — our team supports businesses
                with registration, taxation and compliance without you having to visit an office.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-9 grid max-w-[900px] grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {delhiAreas.map((area) => (
              <div
                key={area}
                className="hover-lift flex items-center justify-center gap-2 rounded-xl border border-navy/10 bg-[#F7FAFD] px-4 py-3 text-[15px] font-medium text-navy"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-green" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                </svg>
                {area}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business services */}
      <div className="bg-[#F7FAFD] py-16">
        <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
          <h2 className="text-[28px] font-bold text-navy sm:text-[34px]">Our Business Services</h2>
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {businessServices.map((service) => (
              <Reveal key={service.id}>
                <article className="hover-lift group h-full rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Image src={service.icon} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold text-navy transition-colors duration-300 group-hover:text-green">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.65] text-[#444]">{service.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-navy p-8 text-center">
            <h3 className="text-[24px] font-bold text-white sm:text-[28px]">Need business support in Delhi?</h3>
            <p className="mx-auto mt-3 max-w-[650px] text-[16px] leading-[1.7] text-white/80">
              Talk to our consultants and get a clear plan for registration, taxation and compliance —
              wherever your business is.
            </p>
            <OpenQuoteButton className="mt-6 inline-flex rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
              Book Free Consultation
            </OpenQuoteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
