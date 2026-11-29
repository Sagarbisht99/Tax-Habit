import Image from "next/image";
import { coreServices, type ServiceVariant } from "../lib/content";
import { ArrowRightIcon } from "./Icons";

const variantStyles: Record<ServiceVariant, { textClass: string; borderClass: string; iconBg: string }> = {
  navy: { textClass: "text-navy", borderClass: "border-navy", iconBg: "#0B2B5C" },
  green: { textClass: "text-green", borderClass: "border-green", iconBg: "#009B2E" },
};

export default function ServicesSection() {
  return (
    <section className="mx-auto w-full max-w-[1260px] px-5 pb-20 pt-20 sm:px-8 md:pt-24">
      <h2 className="mx-auto max-w-[960px] text-center text-[27px] font-bold leading-[1.3] text-navy sm:text-[32px] md:text-[38px] md:leading-[1.25]">
        End-to-End GST, ITR &amp; Accounting Services for Indian Businesses
      </h2>

      <p className="mx-auto mt-7 max-w-[1000px] text-center text-[16px] leading-[1.7] text-[#252525] md:text-[17px]">
        Tax Habit is an Indian accounting firm offering complete GST filing, GST registration, income tax
        returns, TDS and bookkeeping solutions for startups, MSMEs and businesses across India.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {coreServices.map((service) => {
          const style = variantStyles[service.variant];
          return (
            <article
              key={service.id}
              className={`hover-lift group flex flex-col rounded-[10px] border-[3px] ${style.borderClass} p-6`}
            >
              <span
                className="flex h-16 w-16 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                style={{ backgroundColor: style.iconBg }}
              >
                <Image src={service.icon} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
              </span>

              <h3 className="mt-7 text-[22px] font-semibold text-black transition-colors duration-300 group-hover:text-navy">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-[16px] leading-[1.65] text-[#292929]">{service.description}</p>

              <a
                href={service.href}
                className={`mt-6 inline-flex w-fit items-center gap-2 border-b-2 pb-0.5 text-[16px] font-medium ${style.textClass} ${style.borderClass}`}
              >
                Know more
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/services"
          className="inline-flex items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green transition hover:gap-3"
        >
          View all services
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
