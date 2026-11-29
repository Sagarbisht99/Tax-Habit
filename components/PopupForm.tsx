"use client";

import { useEffect, useState } from "react";
import { useContactMutation } from "./useContactMutation";
import { catalogServices } from "../lib/content";

export default function PopupForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const mutation = useContactMutation("Quick quote popup");
  const errorMessage = mutation.error instanceof Error ? mutation.error.message : "";

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function openPopup() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("taxhabit:open-popup", openPopup);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("taxhabit:open-popup", openPopup);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/60 p-3 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="animate-fade-up max-h-[92dvh] w-full max-w-[440px] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between rounded-t-2xl bg-navy p-4 text-white sm:p-5">
              <div>
                <h2 className="text-[19px] font-bold sm:text-[22px]">Get A Free Quote!</h2>
                <p className="mt-0.5 text-[13px] text-white/70">Tell us what you need — we&apos;ll call you back.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close popup"
                className="rounded-lg p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const data = Object.fromEntries(new FormData(form));
                mutation.mutate(data, {
                  onSuccess: () => {
                    setSent(true);
                    form.reset();
                  },
                });
              }}
              className="space-y-3 p-4 sm:space-y-4 sm:p-6"
            >
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-navy">Full Name <span className="text-green">*</span></span>
                <input type="text" name="name" required placeholder="Enter your full name" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-medium text-navy">Business Email <span className="text-green">*</span></span>
                  <input type="email" name="email" required placeholder="Enter your business email" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-medium text-navy">Phone Number <span className="text-green">*</span></span>
                  <input type="tel" name="phone" required placeholder="Enter your phone number" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-medium text-navy">State <span className="text-green">*</span></span>
                  <input type="text" name="state" required placeholder="Enter your state" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-medium text-navy">Service <span className="text-green">*</span></span>
                  <select name="service" required defaultValue="" className="h-10 w-full rounded-lg border border-navy/15 bg-white px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20">
                    <option value="" disabled>Select a service</option>
                    {catalogServices.map((service) => (
                      <option key={service.slug} value={service.title}>{service.title}</option>
                    ))}
                    <option value="Other / Need guidance">Other / Need guidance</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-navy">Message (optional)</span>
                <textarea name="message" rows={2} placeholder="Tell us briefly about your requirement" className="w-full rounded-lg border border-navy/15 px-3 py-2 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
              </label>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full rounded-[7px] bg-green py-2.5 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:py-3 sm:text-[16px]"
              >
                {mutation.isPending ? "Sending..." : "Request Callback"}
              </button>

              {errorMessage && <p role="alert" className="mt-3 text-[14px] font-medium text-red-600">{errorMessage}</p>}
              {sent && (
                <p role="status" className="rounded-lg bg-green/10 px-3 py-2 text-[15px] font-medium text-green">
                  Thank you! We&apos;ll contact you shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
