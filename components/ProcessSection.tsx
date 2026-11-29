import OpenQuoteButton from "./OpenQuoteButton";

const steps = [
  {
    number: 1,
    title: "Share Your Requirements",
    description:
      "Tell us about your business, the service you require and any existing compliance or documentation concerns.",
    icon: "M4 5h16v11H9l-5 4z",
  },
  {
    number: 2,
    title: "Requirement Assessment",
    description:
      "We review your requirements and identify the applicable registrations, filings, documents and regulatory provisions.",
    icon: "M9 4h6v3H9zM6 7h12v13H6zM9 12h6M9 16h6",
  },
  {
    number: 3,
    title: "Proposal & Documentation",
    description:
      "We communicate the scope of work, applicable professional fees and required documents before proceeding.",
    icon: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  },
  {
    number: 4,
    title: "Execution & Filing",
    description:
      "Our team coordinates the documentation, preparation and applicable filing or registration process.",
    icon: "M12 3a9 9 0 1 0 8 4.9M12 7v5l4 2M20 3v5h-5",
  },
  {
    number: 5,
    title: "Updates & Support",
    description:
      "We keep you informed about the progress and provide assistance with subsequent requirements within the agreed scope.",
    icon: "M12 3a6 6 0 0 0-6 6v5a6 6 0 0 0 12 0V9a6 6 0 0 0-6-6zM5 13H3v3a4 4 0 0 0 4 4h1v-2H7a2 2 0 0 1-2-2zm16 0h-2v3a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4z",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-28 bg-[#F7FAFD] py-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green/10 px-4 py-2 text-[14px] font-semibold uppercase tracking-wide text-green">
            <span className="h-1.5 w-1.5 rounded-full bg-green" />
            Our Process
          </span>
          <h2 className="mt-5 text-[28px] font-bold text-navy sm:text-[36px]">
            A Simple, Transparent Way to Work With Us
          </h2>
          <p className="mx-auto mt-4 max-w-[800px] text-[17px] leading-[1.75] text-[#444]">
            From your first enquiry to ongoing compliance, our process is structured so you always know
            what is happening, what is required and what comes next.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-green text-[14px] font-bold text-white shadow">
                  {step.number}
                </span>
                <span className="mt-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy shadow-sm">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={step.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-[17px] font-bold leading-snug text-navy">{step.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-[#555]">{step.description}</p>
              </article>

              {index < steps.length - 1 && (
                <div
                  className="absolute -right-5 top-1/2 hidden -translate-y-1/2 items-center gap-1 lg:flex"
                  style={{ animationDelay: `${index * 180}ms` }}
                  aria-hidden="true"
                >
                  <span className="animate-dash-flow h-[2px] w-4 rounded-full" />
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-green/10">
                    <span className="absolute inset-0 animate-ping rounded-full bg-green/20" />
                    <svg
                      viewBox="0 0 24 24"
                      className="animate-arrow-slide relative h-4 w-4 stroke-green"
                      fill="none"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ animationDelay: `${index * 180}ms` }}
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <OpenQuoteButton className="inline-flex rounded-[7px] bg-green px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110">
            Start working with us
          </OpenQuoteButton>
        </div>
      </div>
    </section>
  );
}
