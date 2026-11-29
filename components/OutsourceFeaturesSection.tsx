const iconClass = "h-7 w-7";

const features = [
  {
    title: "Precision and Quality",
    description: "Accurate GST, ITR and TDS filings backed by our commitment to precision and compliance.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "India-Wide Expertise",
    description: "Serving startups, MSMEs and enterprises across Mumbai, Delhi, Bengaluru, Hyderabad and beyond.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    ),
  },
  {
    title: "Advanced Tools",
    description: "Proficient with Tally, QuickBooks, Xero, Zoho Books, Busy and other leading accounting software.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path d="M14 7a4 4 0 0 0-5 5L4 17a2 2 0 0 0 3 3l5-5a4 4 0 0 0 5-5l-3 3-3-3z" />
      </svg>
    ),
  },
  {
    title: "Transparent Reporting",
    description: "Clear, detailed reports of your GST filings, ITR, TDS and outsourced accounting tasks.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4M9 12h6M9 16h6" />
      </svg>
    ),
  },
  {
    title: "Focus on Your Core Business",
    description: "Outsource your accounting and compliance needs to us and focus on growing your business.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path d="M20 12a8 8 0 1 1-3-6.2" />
        <path d="M20 4v5h-5" />
      </svg>
    ),
  },
  {
    title: "Hire GST & Tax Experts",
    description:
      "75+ CA firms and businesses have reduced compliance costs by up to 50% with our remote team. Hassle-free onboarding within 24 working hours.",
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </svg>
    ),
  },
];

export default function OutsourceFeaturesSection() {
  return (
    <section className="bg-white pb-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <div className="text-center">
          <h2 className="text-[28px] font-bold uppercase tracking-tight text-black sm:text-[38px]">
            Outsource <span className="relative inline-block border-2 border-green/40 px-1">Accounting</span> Services
          </h2>
          <p className="mt-5 text-[17px] font-medium text-navy">
            One Step Solution for your GST, ITR, TDS &amp; Bookkeeping Needs
          </p>
          <p className="mx-auto mt-6 max-w-[1000px] text-[16px] leading-[1.7] text-[#333]">
            Tax Habit is an Indian accounting firm helping businesses stay compliant and tax-efficient. From
            GST registration and monthly returns to income tax filing, TDS and complete bookkeeping, we
            handle your compliance with accuracy, transparency and complete precision.
          </p>
          <h3 className="mt-10 text-[17px] font-semibold text-navy sm:text-[19px]">
            Outsource Your GST, Tax &amp; Accounting Needs to Experienced Indian Professionals:
          </h3>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={`flex items-start gap-5 rounded-2xl p-6 ${index % 2 === 0 ? "bg-[#F2F9F5]" : "bg-[#F4F8FC]"}`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                {feature.icon}
              </span>
              <div>
                <h4 className="text-[19px] font-semibold text-black">{feature.title}</h4>
                <p className="mt-2 text-[16px] leading-[1.65] text-[#333]">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
