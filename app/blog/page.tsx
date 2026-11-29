import { pageMetadata } from "../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import SiteHeader from "../../components/SiteHeader";
import { blogPosts } from "../../lib/blog-posts";

export const metadata = pageMetadata({
  title: "Tax & Accounting Blog | GST, ITR & TDS Guides",
  description:
    "Read practical guides on GST filing, GST registration, ITR, TDS and accounting compliance for Indian businesses, written by the experts at Tax Habit Advisory.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Insights & Updates"
          title="Tax Habit Blog"
          subtitle="Simple, practical guides to help Indian businesses understand GST, income tax, TDS and accounting."
        />

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition hover:shadow-lg md:grid-cols-2"
            >
              <Image
                src={featured.image}
                alt={featured.title}
                width={736}
                height={414}
                className="h-full min-h-[260px] w-full object-cover"
              />
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <span className="w-fit rounded-full bg-green/10 px-3 py-1 text-[14px] font-semibold text-green">
                  {featured.category}
                </span>
                <h2 className="mt-4 text-[26px] font-bold leading-tight text-navy transition group-hover:text-green sm:text-[30px]">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#444]">{featured.excerpt}</p>
                <p className="mt-5 text-[14px] font-medium text-[#666]">
                  {featured.date} &nbsp;&bull;&nbsp; {featured.readTime}
                </p>
                <span className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green">
                  Read article
                  <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-green" aria-hidden="true">
                    <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                  </svg>
                </span>
              </div>
            </Link>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={736}
                    height={414}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="rounded-full bg-green/10 px-3 py-1 text-[13px] font-semibold text-green">
                      {post.category}
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold leading-snug text-navy transition group-hover:text-green">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[15px] leading-[1.65] text-[#555]">{post.excerpt}</p>
                    <p className="mt-4 text-[14px] font-medium text-[#777]">
                      {post.date} &nbsp;&bull;&nbsp; {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
