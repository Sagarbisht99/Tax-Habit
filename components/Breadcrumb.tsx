"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { blogPosts, catalogServices } from "../lib/content";
import JsonLd from "./JsonLd";

const pageNames: Record<string, string> = {
  about: "About Us",
  services: "Services",
  blog: "Blog",
  contact: "Contact Us",
  faq: "FAQ",
  terms: "Terms & Conditions",
  privacy: "Privacy Policy",
};

export default function Breadcrumb() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const items: { label: string; href?: string }[] = [{ label: "Home", href: "/" }];

  let accumulated = "";
  segments.forEach((segment, index) => {
    accumulated += `/${segment}`;
    const isLast = index === segments.length - 1;

    let label = decodeURIComponent(segment).replace(/-/g, " ");
    if (index === 0) {
      label = pageNames[segment] ?? label;
    } else if (segments[0] === "services") {
      label = catalogServices.find((service) => service.slug === segment)?.title ?? label;
    } else if (segments[0] === "blog") {
      label = blogPosts.find((post) => post.slug === segment)?.title ?? label;
    }

    items.push({ label, href: isLast ? undefined : accumulated });
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: `https://taxhabit.in${item.href}` } : {}),
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-[#666]">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <span className="text-[#aaa]" aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="transition hover:text-green">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-navy">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
      </nav>
    </>
  );
}
