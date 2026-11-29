import content from "../data/content.json";

export type ServiceVariant = "navy" | "green";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  variant: ServiceVariant;
  category: "core" | "business" | "extra";
  featured: boolean;
  href: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
};

export const services = content.services as Service[];
export const coreServices = services.filter((service) => service.category === "core");
export const businessServices = services.filter((service) => service.category === "business");
export const serviceNames = services.map((service) => service.title);

export type FAQ = { question: string; answer: string };

export type CatalogService = {
  id: string;
  slug: string;
  number: number;
  title: string;
  description: string;
  image: string;
  variant: ServiceVariant;
  category: string;
  href: string;
  price: string;
  priceUnit: string;
  includes: string[];
  faqs: FAQ[];
};

export type Stat = { value: string; label: string };

export const catalogServices = content.catalogServices as CatalogService[];
export const stats = content.stats as Stat[];
export const generalFaqs = content.generalFaqs as FAQ[];

export function getService(slug: string) {
  return catalogServices.find((service) => service.slug === slug);
}

export const blogPosts = content.blogPosts as BlogPost[];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
