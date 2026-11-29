"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { catalogServices } from "../lib/content";

const PER_PAGE = 9;

export default function ServicesGrid() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(catalogServices.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const items = catalogServices.slice(start, start + PER_PAGE);

  function goToPage(next: number) {
    setPage(next);
    document.getElementById("all-services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="hover-lift group block overflow-hidden rounded-2xl border border-navy/10 bg-white"
          >
            <div className="relative h-40 overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                width={400}
                height={260}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[14px] font-bold text-navy shadow">
                {service.number}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-[17px] font-bold leading-snug text-navy transition group-hover:text-green">
                {service.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-[1.6] text-[#555]">{service.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-green">
                View details
                <svg viewBox="0 0 448 512" className="h-3 w-3 fill-green transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => goToPage(Math.max(1, page - 1))}
          disabled={page === 1}
          className="rounded-lg border border-navy/15 bg-white px-4 py-2 text-[15px] font-medium text-navy transition hover:border-green hover:text-green disabled:cursor-not-allowed disabled:opacity-40"
        >
          &larr; Prev
        </button>

        {Array.from({ length: totalPages }).map((_, index) => {
          const number = index + 1;
          return (
            <button
              key={number}
              type="button"
              onClick={() => goToPage(number)}
              aria-current={page === number ? "page" : undefined}
              className={`h-9 w-9 rounded-lg text-[15px] font-semibold transition ${
                page === number
                  ? "bg-green text-white shadow"
                  : "border border-navy/15 bg-white text-navy hover:border-green hover:text-green"
              }`}
            >
              {number}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => goToPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="rounded-lg border border-navy/15 bg-white px-4 py-2 text-[15px] font-medium text-navy transition hover:border-green hover:text-green disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next &rarr;
        </button>
      </div>

      <p className="mt-4 text-center text-[14px] text-[#666]">
        Showing {start + 1}&ndash;{Math.min(start + PER_PAGE, catalogServices.length)} of {catalogServices.length} services
      </p>
    </>
  );
}
