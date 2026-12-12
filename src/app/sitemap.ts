import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: site.url + "/es", en: site.url + "/en", "x-default": site.url + "/" };
  return [languages.es, languages.en].map(url => ({ url, alternates: { languages } }));
}
