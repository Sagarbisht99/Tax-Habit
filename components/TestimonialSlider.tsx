"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote: "Our GST filings are finally always on time.",
    body: "The team handles GSTR-1 and GSTR-3B every month and makes sure we never miss a deadline. Our ITC claims are now fully optimized.",
    name: "Rahul Sharma",
    role: "Founder, D2C Retail Brand",
    avatar: "/images/testimonials/01.jpg",
    bg: "bg-[#F2F7FC]",
  },
  {
    quote: "GST registration was done in just a few days.",
    body: "From paperwork to approval, they handled everything. Their team keeps our books updated and our compliance worry-free.",
    name: "Arjun Nair",
    role: "Startup Owner, Bengaluru",
    avatar: "/images/testimonials/02.jpg",
    bg: "bg-[#EDF8F1]",
  },
  {
    quote: "Compliance costs came down without compromising quality.",
    body: "We outsourced bookkeeping and TDS work to them. The reporting is accurate and the savings have been significant.",
    name: "Vikram Patel",
    role: "Manufacturing Unit, Ahmedabad",
    avatar: "/images/testimonials/03.jpg",
    bg: "bg-[#F2F7FC]",
  },
  {
    quote: "Professional, punctual and genuinely helpful.",
    body: "From company incorporation to ROC filings, every step was explained clearly. I would recommend Tax Habit Advisory to any business owner.",
    name: "Manish Verma",
    role: "Real Estate Consultant, Gurugram",
    avatar: "/images/testimonials/04.jpg",
    bg: "bg-[#EDF8F1]",
  },
  {
    quote: "My ITR and TDS filings are completely stress-free.",
    body: "They reviewed my books, organized everything and guided me on the right deductions. I got my refund much faster this year.",
    name: "Karan Malhotra",
    role: "Trader, Delhi",
    avatar: "/images/testimonials/05.jpg",
    bg: "bg-[#F2F7FC]",
  },
  {
    quote: "They feel like an extension of our own finance team.",
    body: "Monthly reports are clear, queries get answered quickly and our audit preparation was far smoother than previous years.",
    name: "Priya Mehta",
    role: "Freelance Consultant, Mumbai",
    avatar: "/images/testimonials/06.jpg",
    bg: "bg-[#EDF8F1]",
  },
  {
    quote: "Selling online got much easier with their support.",
    body: "They manage our GST returns and e-commerce compliance while we focus on growing the business. Great communication throughout.",
    name: "Sneha Iyer",
    role: "E-commerce Seller, Chennai",
    avatar: "/images/testimonials/07.jpg",
    bg: "bg-[#F2F7FC]",
  },
  {
    quote: "A reliable partner for our outsourcing work.",
    body: "Their team handles our clients' filings with accuracy and transparency. The process is smooth and the support is always timely.",
    name: "Neha Gupta",
    role: "CA Firm Owner, Delhi",
    avatar: "/images/testimonials/08.jpg",
    bg: "bg-[#EDF8F1]",
  }
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 24 24" className="h-4 w-4 fill-green" aria-hidden="true">
          <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 6.8 21l1.2-6.9-5-4.9 6.9-1z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  function goTo(index: number) {
    const clamped = Math.max(0, Math.min(testimonials.length - 1, index));
    const track = trackRef.current;
    const card = track?.querySelector("[data-card]") as HTMLElement | null;
    if (track && card) {
      track.scrollTo({ left: (card.offsetWidth + 24) * clamped, behavior: "smooth" });
    }
    setActive(clamped);
  }

  function onScroll() {
    const track = trackRef.current;
    const card = track?.querySelector("[data-card]") as HTMLElement | null;
    if (track && card) setActive(Math.round(track.scrollLeft / (card.offsetWidth + 24)));
  }

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % testimonials.length;
        goTo(next);
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
      >
        {testimonials.map((item) => (
          <figure
            key={item.name}
            data-card
            className={`group relative flex min-h-[290px] w-[86%] shrink-0 snap-start flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:bg-navy hover:shadow-2xl sm:w-[48%] lg:w-[32%] ${item.bg}`}
          >
            <Stars />
            <blockquote className="mt-5 text-[17px] font-semibold leading-[1.45] text-navy transition-colors duration-300 group-hover:text-white">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#444] transition-colors duration-300 group-hover:text-white/80">
              {item.body}
            </p>

            <figcaption className="mt-auto flex items-center gap-3 pt-6">
              <Image
                src={item.avatar}
                alt={item.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-sm transition-transform duration-300 group-hover:scale-110"
              />
              <span>
                <span className="block text-[15px] font-bold text-navy transition-colors duration-300 group-hover:text-white">
                  {item.name}
                </span>
                <span className="block text-[13px] text-[#555] transition-colors duration-300 group-hover:text-white/70">
                  {item.role}
                </span>
              </span>
              <span className="ml-auto text-[54px] leading-none text-navy/15 transition-colors duration-300 group-hover:text-white/20" aria-hidden="true">
                &rdquo;
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Previous testimonial"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-green hover:text-green"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        <div className="flex gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === index ? "w-7 bg-green" : "w-2.5 bg-navy/20 hover:bg-navy/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Next testimonial"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-green hover:text-green"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
