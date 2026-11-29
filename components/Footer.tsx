import Image from "next/image";
import Link from "next/link";
import OpenQuoteButton from "./OpenQuoteButton";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Business Services", href: "/#business-services" },
      { label: "GST Return Filing", href: "/services" },
      { label: "GST Registration", href: "/services" },
      { label: "ITR Filing", href: "/services" },
      { label: "TDS Return Filing", href: "/services" },
      { label: "Bookkeeping & Accounts", href: "/services" },
      { label: "Company Incorporation", href: "/services" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Startups", href: "/#industries" },
      { label: "Lawyers", href: "/#industries" },
      { label: "Physicians", href: "/#industries" },
      { label: "Education", href: "/#industries" },
      { label: "Real Estate", href: "/#industries" },
      { label: "E-commerce", href: "/#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Tax Habit?", href: "/about" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Our Team", href: "/about" },
      { label: "Blog & Insights", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Get a Quote", href: "#popup" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-green bg-[#071B38] text-white">
      <div className="mx-auto w-full max-w-[1260px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-md">
                <Image
                  src="/images/tax-habit-shield.svg"
                  alt="Tax Habit"
                  width={44}
                  height={44}
                  className="h-10 w-auto object-contain"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-[20px] font-bold">
                  Tax <span className="text-green">Habit</span> Advisory
                </span>
                <span className="block text-[13px] font-medium text-green/90">Small Habit, Big Impact</span>
                <a
                  href="https://taxhabit.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[13px] text-white/60 transition hover:text-green"
                >
                  www.taxhabit.in
                </a>
              </span>
            </div>
            <p className="mt-5 max-w-[260px] text-[15px] leading-[1.7] text-white/70">
              Your trusted Indian accounting partner for GST, ITR, TDS and complete business compliance.
            </p>
            <OpenQuoteButton className="mt-5 inline-flex items-center gap-2 rounded-[7px] bg-green px-4 py-2.5 text-[14px] font-medium text-white transition hover:brightness-110">
              Talk to an expert &rarr;
            </OpenQuoteButton>
          </div>

          {/* Link columns */}
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[16px] font-bold uppercase tracking-wide text-white">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href === "#popup" ? (
                      <OpenQuoteButton className="text-left text-[15px] text-white/70 transition hover:text-green">
                        {link.label}
                      </OpenQuoteButton>
                    ) : (
                      <Link href={link.href} className="text-[15px] text-white/70 transition hover:text-green">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-12 grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:grid-cols-3">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-wide text-green">Call us</p>
            <a href="tel:+918076569863" className="mt-2 block text-[15px] text-white/85 transition hover:text-green">
              +91 80765 69863
            </a>
          </div>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-wide text-green">Email us</p>
            <a href="mailto:taxhabitsolutions@gmail.com" className="mt-2 block break-all text-[15px] text-white/85 transition hover:text-green">
              taxhabitsolutions@gmail.com
            </a>
          </div>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-wide text-green">Visit us</p>
            <p className="mt-2 text-[15px] text-white/85">A1-228 madhu vihar new delhi dwarka sec 3</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[14px] font-semibold uppercase tracking-wide text-white/80">Disclaimer</p>
          <p className="mt-2 max-w-[1000px] text-[14px] leading-[1.7] text-white/55">
            The information on this website is for general guidance only and does not constitute professional,
            tax or legal advice. Laws and deadlines may change — please confirm current requirements with our
            team before acting. Reading this site does not create a client relationship.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#051630]">
        <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-3 px-5 py-5 text-[14px] text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>&copy; 2026 Tax Habit Advisory. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/terms" className="transition hover:text-green">Terms</Link>
            <Link href="/privacy" className="transition hover:text-green">Privacy</Link>
            <Link href="/sitemap" className="transition hover:text-green">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
