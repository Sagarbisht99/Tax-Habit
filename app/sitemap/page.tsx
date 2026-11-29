import { pageMetadata } from "../../lib/seo";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";
import SitemapIndex from "../../components/SitemapIndex";
import { blogPosts, catalogServices } from "../../lib/content";

export const metadata = pageMetadata({
  title: "Sitemap | All Pages, Services & Articles",
  description:
    "Browse every page, accounting service and tax guide published on Tax Habit Advisory, taxhabit.in.",
  path: "/sitemap",
});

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
            <SitemapIndex sections={sections} services={catalogServices} posts={blogPosts} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
