"use client";

import { useEffect, useState } from "react";

export default function PopupForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm animate-fade-in"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="animate-fade-up max-h-[88vh] w-full max-w-[440px] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between rounded-t-2xl bg-navy p-6 text-white">
              <div>
                <h2 className="text-[22px] font-bold">Get A Free Quote!</h2>
                <p className="mt-1 text-[14px] text-white/70">Tell us what you need — we&apos;ll call you back.</p>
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
                    body: JSON.stringify({ ...data, source: "Quick quote popup" }),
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
              className="space-y-4 p-6"
            >
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-navy">Full Name <span className="text-green">*</span></span>
                <input type="text" name="name" required placeholder="Enter your full name" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  <input type="text" name="service" required placeholder="e.g. GST Filing, Company Registration" className="h-10 w-full rounded-lg border border-navy/15 px-3 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-navy">Message (optional)</span>
                <textarea name="message" rows={3} placeholder="Tell us briefly about your requirement" className="w-full rounded-lg border border-navy/15 px-3 py-2.5 text-[15px] outline-none transition focus:border-green focus:ring-2 focus:ring-green/20" />
              </label>

              <button
                type="submit"
                className="w-full rounded-[7px] bg-green py-3 text-[16px] font-semibold text-white transition hover:brightness-110"
              >
                Request Callback
              </button>

              {error && <p role="alert" className="mt-3 text-[14px] font-medium text-red-600">{error}</p>}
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
