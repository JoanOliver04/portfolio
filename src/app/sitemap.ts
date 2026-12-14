import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: site.url + "/es", en: site.url + "/en", "x-default": site.url + "/" };
  const cv = { es: languages.es + "/cv", en: languages.en + "/cv" };
  return [languages, cv].flatMap(paths =>
    [paths.es, paths.en].map(url => ({ url, alternates: { languages: paths } }))
  );
}
