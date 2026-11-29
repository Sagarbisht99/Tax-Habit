"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, source: "Contact page" }),
          });
          const result = await response.json();
          if (!result.ok) throw new Error(result.error || "Something went wrong.");
          setSent(true);
          form.reset();
        } catch (err) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
          setPending(false);
        }
      }}
      className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-[24px] font-bold text-black sm:text-[28px]">Tell Us About Your Business</h2>
      <p className="mt-3 max-w-[560px] text-[16px] leading-[1.7] text-[#444]">
        From GST filing and registrations to income tax, corporate compliance and financial documentation,
        share your details and our team will guide you on the right process, documents and service fees.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label>
          <span className="mb-2 block text-[15px] font-medium text-navy">
            Full Name <span className="text-green">*</span>
          </span>
          <input
            type="text"
            name="name"
            required
            placeholder="Enter your full name"
            className="h-11 w-full rounded-lg border border-navy/15 bg-white px-4 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>

        <label>
          <span className="mb-2 block text-[15px] font-medium text-navy">
            Business Email <span className="text-green">*</span>
          </span>
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your business email"
            className="h-11 w-full rounded-lg border border-navy/15 bg-white px-4 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>

        <label>
          <span className="mb-2 block text-[15px] font-medium text-navy">
            Phone Number <span className="text-green">*</span>
          </span>
          <input
            type="tel"
            name="phone"
            required
            placeholder="Enter your phone number"
            className="h-11 w-full rounded-lg border border-navy/15 bg-white px-4 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>

        <label>
          <span className="mb-2 block text-[15px] font-medium text-navy">
            State <span className="text-green">*</span>
          </span>
          <input
            type="text"
            name="state"
            required
            placeholder="Enter your state"
            className="h-11 w-full rounded-lg border border-navy/15 bg-white px-4 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-2 block text-[15px] font-medium text-navy">
            Service <span className="text-green">*</span>
          </span>
          <input
            type="text"
            name="service"
            required
            placeholder="e.g. GST Filing, Company Registration"
            className="h-11 w-full rounded-lg border border-navy/15 bg-white px-4 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-2 block text-[15px] font-medium text-navy">Message (optional)</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us briefly about your requirement"
            className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-[16px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-[7px] bg-green py-3.5 text-[17px] font-semibold text-white transition hover:brightness-110 sm:w-auto sm:px-10"
      >
        Submit Your Inquiry
      </button>

      {sent && (
        <p role="status" className="mt-4 text-[16px] font-medium text-green">
          Thank you! We have received your inquiry and will get back to you within 24 hours.
        </p>
      )}
    </form>
  );
}
