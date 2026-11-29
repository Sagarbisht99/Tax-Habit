"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "./Icons";

const roles = [
  {
    title: "GST & Bookkeeping Executive",
    points: [
      "Prepares and files GSTR-1, GSTR-3B and other GST returns on time.",
      "Maintains day-to-day books, ledgers and bank reconciliations.",
      "Reconciles GST purchases and sales for accurate Input Tax Credit.",
      "Prepares checklists and gathers documents required for filing.",
      "Shares regular work updates and pending requirements with clients.",
      "Self-reviews every filing before it is submitted.",
    ],
  },
  {
    title: "CA Reviewer",
    points: [
      "Ensures smooth onboarding and document collection for every client.",
      "Reviews GST returns, ITR and TDS filings before submission.",
      "Advises on tax savings, deductions and compliance requirements.",
      "Checks financial statements for accuracy and error-free work.",
      "Acts as a backup for the senior accounts team.",
    ],
  },
  {
    title: "Compliance Coordinator",
    points: [
      "Documents all client meetings and requirements.",
      "Creates and assigns tasks as per each client's needs.",
      "Tracks upcoming GST, ITR and TDS due dates for the team.",
      "Follows up with clients for documents through calls and emails.",
      "Keeps the team's task list updated at all times.",
    ],
  },
];

export default function DedicatedTeamSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white pb-20 pt-4">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <div className="text-center">
          <h2 className="relative inline-block max-w-[900px] text-[28px] font-bold leading-[1.25] text-navy sm:text-[36px]">
            <span className="absolute -left-3 -top-3 h-[70px] w-[70px] border-2 border-green/30" aria-hidden="true" />
            Get a dedicated accounting team for your business at no additional cost!
          </h2>
          <p className="mx-auto mt-7 max-w-[800px] text-[16px] leading-[1.7] text-[#333] sm:text-[17px]">
            Stop spending extra money on compliance. Our expert accounting team handles GST, ITR, TDS and
            bookkeeping for businesses across India — at no additional cost.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Photo with decoration */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <span className="absolute -left-4 top-10 h-[85%] w-[38%] rounded-[100px] bg-green/70" aria-hidden="true" />
            <span className="absolute -right-6 -top-6 h-32 w-32 rounded-full border-[10px] border-navy/10" aria-hidden="true" />
            <span className="absolute -bottom-6 right-10 h-24 w-24 rounded-full bg-[#F2F7FC]" aria-hidden="true" />
            <Image
              src="/images/dedicated-team.jpg"
              alt="Tax Habit advisory team working together in the office"
              width={736}
              height={414}
              className="relative z-10 h-auto w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          {/* Accordion */}
          <div className="w-full rounded-xl border border-navy/10 bg-white">
            {roles.map((role, index) => (
              <div key={role.title} className="border-b border-navy/10 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(open === index ? -1 : index)}
                  aria-expanded={open === index}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-[18px] font-medium text-navy"
                >
                  {role.title}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`}
                  />
                </button>
                {open === index && (
                  <ul className="space-y-3 px-5 pb-5">
                    {role.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[16px] leading-[1.55] text-[#333]">
                        <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-green" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
