import type { Metadata } from "next";

const siteUrl = "https://taxhabit.in";
const defaultImage = `${siteUrl}/images/tax-habit-shield.svg`;

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const ogImage = image?.startsWith("http") ? image : `${siteUrl}${image ?? "/images/tax-habit-shield.svg"}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      url,
      siteName: "Tax Habit Advisory",
      title,
      description,
      images: [{ url: ogImage, width: 512, height: 512, alt: "Tax Habit Advisory" }],
      publishedTime,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
