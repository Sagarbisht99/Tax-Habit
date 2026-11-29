"use client";

import { useMutation } from "@tanstack/react-query";

export function useContactMutation(source: string) {
  return useMutation({
    mutationFn: async (values: Record<string, unknown>) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error || "Something went wrong.");
      return result as { ok: boolean; demo?: boolean };
    },
  });
}
