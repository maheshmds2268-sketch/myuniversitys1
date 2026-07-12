import type { MetadataRoute } from "next";
import { programs } from "@/data/programs";
import { categories } from "@/data/categories";
import { countries } from "@/data/countries";

const BASE_URL = "https://myuniversitys.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/programs`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/universities`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/countries`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  const categoryPages = categories.map((cat) => ({
    url: `${BASE_URL}/programs/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const programPages = programs.map((program) => ({
    url: `${BASE_URL}/programs/${program.categorySlug}/${program.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const countryAnchors = countries.map((country) => ({
    url: `${BASE_URL}/countries#${country.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...programPages, ...countryAnchors];
}
