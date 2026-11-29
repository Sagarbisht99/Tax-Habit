import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tax Habit Advisory — GST, ITR & Accounting Services",
    short_name: "Tax Habit",
    description: "Small Habit, Big Impact. GST, ITR, TDS and accounting services for Indian businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b2b5c",
    icons: [
      { src: "/images/tax-habit-shield.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/images/tax-habit-shield.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
