import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";
import { blogPosts, catalogServices } from "../../lib/content";

export const metadata: Metadata = {
  title: "Sitemap - Tax Habit Advisory",
  description: "Browse all pages, services and articles on Tax Habit Advisory.",
};

const sections = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal & Info",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  {
    title: "Homepage Sections",
    links: [
      { label: "Why Tax Habit?", href: "/#why-tax-habit" },
      { label: "Our Process", href: "/#process" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Industries", href: "/#industries" },
      { label: "Business Services", href: "/#business-services" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Sitemap"
          title="Browse our website"
          subtitle="Find every page, service and article from Tax Habit Advisory in one place."
        />

        <section className="bg-white py-14">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {sections.map((section) => (
                <div key={section.title} className="rounded-2xl border border-navy/10 bg-[#F7FAFD] p-6">
                  <h2 className="text-[19px] font-bold text-navy">{section.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="text-[15px] text-[#333] transition hover:text-green">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 p-6">
                <h2 className="text-[19px] font-bold text-navy">All Services ({catalogServices.length})</h2>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {catalogServices.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="text-[14px] text-[#333] transition hover:text-green">
                        {service.number}. {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-navy/10 p-6">
                <h2 className="text-[19px] font-bold text-navy">All Articles ({blogPosts.length})</h2>
                <ul className="mt-4 space-y-2">
                  {blogPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className="text-[14px] text-[#333] transition hover:text-green">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
