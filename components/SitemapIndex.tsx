"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Section = { title: string; links: { label: string; href: string }[] };
type ServiceItem = { slug: string; number: number; title: string };
type PostItem = { slug: string; title: string };

export default function SitemapIndex({
  sections,
  services,
  posts,
}: {
  sections: Section[];
  services: ServiceItem[];
  posts: PostItem[];
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("q") ?? "";
    setQuery(value);
  }, []);

  const matches = (text: string) => text.toLowerCase().includes(query.trim().toLowerCase());
  const filteredSections = sections
    .map((section) => ({ ...section, links: section.links.filter((link) => matches(link.label)) }))
    .filter((section) => section.links.length > 0);
  const filteredServices = services.filter((service) => matches(`${service.number} ${service.title}`));
  const filteredPosts = posts.filter((post) => matches(post.title));
  const hasResults = filteredSections.length + filteredServices.length + filteredPosts.length > 0;

  return (
    <>
      <div className="mb-9 rounded-xl border border-navy/10 bg-white p-4">
        <label htmlFor="sitemap-search" className="block text-[14px] font-semibold text-navy">
          Search this sitemap
        </label>
        <input
          id="sitemap-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search pages, services or articles..."
          className="mt-2 h-11 w-full rounded-lg border border-navy/15 px-3 text-[16px] outline-none focus:border-green focus:ring-2 focus:ring-green/20"
        />
      </div>

      {!hasResults ? (
        <p className="rounded-xl border border-navy/10 bg-white p-6 text-center text-[16px] text-[#555]">
          No matches found. Try a different keyword.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {filteredSections.map((section) => (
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
            {filteredServices.length > 0 && (
              <div className="rounded-2xl border border-navy/10 p-6">
                <h2 className="text-[19px] font-bold text-navy">All Services ({filteredServices.length})</h2>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {filteredServices.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="text-[14px] text-[#333] transition hover:text-green">
                        {service.number}. {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {filteredPosts.length > 0 && (
              <div className="rounded-2xl border border-navy/10 p-6">
                <h2 className="text-[19px] font-bold text-navy">All Articles ({filteredPosts.length})</h2>
                <ul className="mt-4 space-y-2">
                  {filteredPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className="text-[14px] text-[#333] transition hover:text-green">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
