"use client";

import type { ReactNode } from "react";

export default function OpenQuoteButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("taxhabit:open-popup"))}
      className={className}
    >
      {children}
    </button>
  );
}
