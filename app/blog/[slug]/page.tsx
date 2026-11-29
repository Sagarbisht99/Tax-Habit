import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import JsonLd from "../../../components/JsonLd";
import OpenQuoteButton from "../../../components/OpenQuoteButton";
import Breadcrumb from "../../../components/Breadcrumb";
import SiteHeader from "../../../components/SiteHeader";
import { blogPosts, getPost } from "../../../lib/blog-posts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return {
    title: post?.title ?? "Article",
    description: post?.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post?.title ?? "Article",
      description: post?.excerpt,
      url: `/blog/${slug}`,
      images: post ? [post.image] : undefined,
      publishedTime: post ? new Date(post.date).toISOString() : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          image: post.image,
          datePublished: new Date(post.date).toISOString(),
          author: { "@type": "Organization", name: "Tax Habit Advisory", url: "https://taxhabit.in" },
          publisher: { "@type": "Organization", name: "Tax Habit Advisory" },
          mainEntityOfPage: `https://taxhabit.in/blog/${post.slug}`,
        }}
      />
      <main>
        <article className="bg-white py-14">
          <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8">
            <Breadcrumb />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green/10 px-3 py-1 text-[14px] font-semibold text-green">
                {post.category}
              </span>
              <span className="text-[15px] font-medium text-[#666]">
                {post.date} &nbsp;&bull;&nbsp; {post.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-[32px] font-bold leading-[1.2] text-navy sm:text-[42px]">{post.title}</h1>

            <p className="mt-5 text-[19px] font-medium leading-[1.7] text-[#444]">{post.excerpt}</p>

            <div className="mt-6 flex items-center gap-3 border-b border-navy/10 pb-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-[14px] font-bold text-white">
                TH
              </span>
              <div>
                <p className="text-[15px] font-bold text-navy">Tax Habit Advisory</p>
                <p className="text-[14px] text-[#666]">www.taxhabit.in</p>
              </div>
            </div>

            <Image
              src={post.image}
              alt={post.title}
              width={736}
              height={414}
              priority
              className="mt-8 h-auto w-full rounded-2xl object-cover shadow-md"
            />

            <div className="mt-10 space-y-6">
              {post.content.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-[19px] font-medium leading-[1.85] text-navy"
                      : "text-[17px] leading-[1.9] text-[#333]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-hero p-7">
              <h2 className="text-[20px] font-bold text-navy">Need help with this?</h2>
              <p className="mt-2 text-[16px] leading-[1.7] text-[#444]">
                Our team can handle your GST, ITR, TDS and accounting requirements from start to finish.
              </p>
              <OpenQuoteButton className="mt-5 inline-flex rounded-[7px] bg-green px-6 py-3 text-[16px] font-medium text-white transition hover:brightness-110">
                Talk to an expert
              </OpenQuoteButton>
            </div>
          </div>
        </article>

        <section className="bg-[#F7FAFD] py-16">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <h2 className="text-[26px] font-bold text-navy sm:text-[32px]">Read more</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group rounded-xl border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-[13px] font-semibold text-green">{item.category}</span>
                  <h3 className="mt-2 text-[17px] font-bold leading-snug text-navy group-hover:text-green">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#777]">{item.readTime}</p>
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
