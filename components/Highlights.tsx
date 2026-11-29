import Image from "next/image";

const highlights = [
  {
    icon: "/images/icon-tax-green.png",
    alt: "Certified tax return filing badge",
    title: "GST Return Filing by Expert Consultants (Starts at ₹999)",
    iconClass: "h-16 w-16",
  },
  {
    icon: "/images/icon-certified-green.png",
    alt: "QuickBooks and Xero certified",
    title: "Tally & QuickBooks Certified Experts",
    iconClass: "h-16 w-16",
  },
  {
    icon: "/images/icon-cost-green.png",
    alt: "Cost reduction",
    title: "Save Up to 50% on Compliance Costs",
    iconClass: "h-12 w-12",
  },
];

export default function Highlights() {
  return (
    <section aria-label="Key benefits" className="relative z-10">
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-5 px-5 sm:px-8 md:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="flex min-h-[130px] items-center gap-5 rounded-[20px] bg-navy px-6 py-5"
          >
            <Image
              src={item.icon}
              alt={item.alt}
              width={64}
              height={64}
              className={`${item.iconClass} shrink-0 object-contain`}
            />
            <h3 className="text-[16px] font-medium leading-[27px] text-white">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
