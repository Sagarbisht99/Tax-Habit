import type { Metadata } from "next";
import localFont from "next/font/local";
import ChatWidget from "../components/ChatWidget";
import CallButton from "../components/CallButton";
import WhatsAppButton from "../components/WhatsAppButton";
import ServiceMarquee from "../components/ServiceMarquee";
import PopupForm from "../components/PopupForm";
import JsonLd from "../components/JsonLd";
import Providers from "../components/Providers";
import "./globals.css";

const figtree = localFont({
  src: "../public/fonts/figtree-latin.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

const siteUrl = "https://taxhabit.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tax Habit Advisory | Small Habit, Big Impact",
    template: "%s | Tax Habit Advisory",
  },
  description:
    "Tax Habit Advisory (taxhabit.in) is an Indian accounting firm offering GST filing, GST registration, ITR, TDS, bookkeeping and business advisory services across India, including Delhi NCR.",
  keywords: [
    "Tax Habit Advisory",
    "taxhabit.in",
    "GST return filing",
    "GST registration",
    "ITR filing",
    "TDS return filing",
    "bookkeeping services India",
    "accounting firm Delhi",
    "tax consultant Dwarka",
  ],
  applicationName: "Tax Habit Advisory",
  authors: [{ name: "Tax Habit Advisory" }],
  creator: "Tax Habit Advisory",
  publisher: "Tax Habit Advisory",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Tax Habit Advisory",
    title: "Tax Habit Advisory | Small Habit, Big Impact",
    description:
      "GST filing, ITR, TDS, bookkeeping and business advisory services for Indian businesses. Small Habit, Big Impact.",
    images: [{ url: "/images/tax-habit-shield.svg", width: 512, height: 512, alt: "Tax Habit Advisory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax Habit Advisory | Small Habit, Big Impact",
    description: "GST, ITR, TDS and accounting services for Indian businesses.",
    images: ["/images/tax-habit-shield.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Business",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Tax Habit Advisory",
  url: siteUrl,
  logo: `${siteUrl}/images/tax-habit-shield.svg`,
  slogan: "Small Habit, Big Impact",
  email: "taxhabitsolutions@gmail.com",
  telephone: "+918076569863",
  address: {
    "@type": "PostalAddress",
    streetAddress: "A1-228 madhu vihar",
    addressLocality: "new delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "New Delhi" },
  ],
  priceRange: "₹₹",
  openingHours: "Mo-Sa 09:30-19:00",
  knowsAbout: [
    "GST filing",
    "GST registration",
    "Income tax returns",
    "TDS filing",
    "Bookkeeping",
    "Company incorporation",
    "Business advisory",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-80765-69863",
    email: "taxhabitsolutions@gmail.com",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
  sameAs: [`${siteUrl}/about`, `${siteUrl}/services`, `${siteUrl}/blog`, `${siteUrl}/contact`],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tax Habit Advisory",
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/sitemap?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full pb-11" suppressHydrationWarning>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <Providers>
          {children}
          <CallButton />
          <WhatsAppButton />
          <PopupForm />
          <ChatWidget />
          <ServiceMarquee />
        </Providers>
      </body>
    </html>
  );
}
