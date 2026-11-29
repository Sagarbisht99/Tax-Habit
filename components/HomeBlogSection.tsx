import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { blogPosts } from "../lib/blog-posts";

export default function HomeBlogSection() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="bg-hero py-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[15px] font-semibold uppercase tracking-[0.18em] text-green">Insights &amp; Updates</span>
              <h2 className="mt-2 text-[30px] font-bold text-navy sm:text-[36px]">From Our Blog</h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-2 border-b-2 border-green pb-0.5 text-[16px] font-medium text-green transition hover:gap-3"
            >
              View all posts
              <svg viewBox="0 0 448 512" className="h-3.5 w-3.5 fill-green" aria-hidden="true">
                <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
              </svg>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 100}>
              <Link
                href={`/blog/${post.slug}`}
                className="hover-lift group block h-full overflow-hidden rounded-2xl border border-navy/10 bg-white"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={736}
                  height={414}
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <span className="rounded-full bg-green/10 px-3 py-1 text-[13px] font-semibold text-green">
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-[18px] font-bold leading-snug text-navy transition group-hover:text-green">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-[#555]">{post.excerpt}</p>
                  <p className="mt-4 text-[14px] text-[#777]">
                    {post.date} &nbsp;&bull;&nbsp; {post.readTime}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
