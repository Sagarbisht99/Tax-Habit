import Image from "next/image";

type Industry = {
  name: string;
  icon: string;
};

const industries: Industry[] = [
  { name: "Education", icon: "/images/industries/education.png" },
  { name: "Rental Business", icon: "/images/industries/rental.png" },
  { name: "Real Estate Industry", icon: "/images/industries/realestate.png" },
  { name: "Nonprofit Organization", icon: "/images/industries/nonprofit.png" },
  { name: "Marketing Industry", icon: "/images/industries/marketing.png" },
  { name: "Franchise Business", icon: "/images/industries/franchise.png" },
  { name: "Amazon Sellers", icon: "/images/industries/amazon.png" },
  { name: "Online/Ecommerce", icon: "/images/industries/ecommerce.png" },
  { name: "Lawyers", icon: "/images/industries/lawyers.png" },
  { name: "Mining Industry", icon: "/images/industries/mining.png" },
  { name: "Physicians", icon: "/images/industries/physicians.png" },
  { name: "Pharma", icon: "/images/industries/pharma.png" },
];

const positioned = industries.map((industry, index) => {
  const angle = (index / industries.length) * Math.PI * 2 - Math.PI / 2;
  return {
    ...industry,
    x: 50 + 37 * Math.cos(angle),
    y: 50 + 37 * Math.sin(angle),
    index,
  };
});

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <h2 className="mx-auto max-w-[760px] text-center text-[28px] font-bold leading-[1.25] text-navy sm:text-[34px]">
          Trusted by Indian businesses across these Industries
        </h2>

        {/* Circular network with animations */}
        <div className="relative mx-auto mt-14 hidden h-[680px] w-full max-w-[1050px] xl:block">
          {/* Rotating rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2">
            <div className="animate-orbit h-full w-full rounded-full border-2 border-dashed border-navy/15" />
          </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2">
            <div className="animate-orbit-reverse h-full w-full rounded-full border-2 border-dotted border-green/25" />
          </div>

          {/* Radial connectors */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {positioned.map((industry) => (
              <line
                key={industry.name}
                x1="50"
                y1="50"
                x2={industry.x}
                y2={industry.y}
                stroke="#cbd5e1"
                strokeWidth="0.28"
              />
            ))}
          </svg>

          {/* Industry cards around the circle */}
          {positioned.map((industry) => (
            <div
              key={industry.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${industry.x}%`, top: `${industry.y}%` }}
            >
              <div
                className="animate-bob w-[130px] rounded-xl bg-white p-3 text-center shadow-md ring-1 ring-navy/5 transition-shadow duration-300 hover:shadow-xl"
                style={{ animationDelay: `${industry.index * 0.35}s` }}
              >
                <Image src={industry.icon} alt="" width={48} height={48} className="mx-auto h-12 w-12 object-contain" />
                <p className="mt-2 text-[14px] font-semibold leading-tight text-navy">{industry.name}</p>
              </div>
            </div>
          ))}

          {/* Center logo */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 animate-ping rounded-2xl bg-green/20" aria-hidden="true" />
            <div className="relative rounded-2xl bg-white px-5 py-4 shadow-lg ring-1 ring-green/20">
              <Image
                src="/images/tax-habit-shield.svg"
                alt="Tax Habit"
                width={64}
                height={64}
                className="mx-auto h-14 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Grid fallback */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:hidden">
          {industries.map((industry) => (
            <div key={industry.name} className="rounded-xl border border-navy/10 bg-white p-4 text-center shadow-sm">
              <Image src={industry.icon} alt="" width={48} height={48} className="mx-auto h-12 w-12 object-contain" />
              <p className="mt-2 text-[14px] font-semibold text-navy">{industry.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#quote"
            className="inline-flex rounded-[7px] bg-green px-6 py-3 text-[17px] font-medium text-white transition hover:brightness-110"
          >
            View all Industries
          </a>
        </div>
      </div>
    </section>
  );
}
