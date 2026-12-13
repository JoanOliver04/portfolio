import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { site, locationEn, locationEs } from "@/content/site";
import type { Locale } from "@/types";
import { Providers } from "@/components/providers/Providers";
import "@/app/globals.css";

const lato = localFont({
  src: [
    { path: "../../app/fonts/lato-latin-400-normal.woff2", weight: "400" },
    { path: "../../app/fonts/lato-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export function portfolioMetadata(locale: Locale): Metadata {
  const spanish = locale === "es";
  const title = `${site.name} — ${spanish ? site.roleEs : site.roleEn}`;
  const description = spanish
    ? "Desarrollador full stack junior en Valencia. Conoce mis proyectos con TypeScript y Python y prueba Lexora y Planora sin registro."
    : "Junior full-stack developer in Valencia, Spain. Explore my TypeScript and Python projects and try Lexora and Planora without signing up.";
  return {
    metadataBase: new URL(site.url),
    title: {
      default: title,
      template: `%s — ${site.name}`,
    },
    description,
    applicationName: `${site.name} — Portfolio`,
    authors: [{ name: site.name, url: site.linkedin }],
    creator: site.name,
    keywords: [
      "Joan Oliver",
      "Joan V. Oliver Rosell",
      "Full-Stack Developer",
      "TypeScript",
      "Python",
      "Next.js",
      "FastAPI",
      "Machine Learning",
      "Data",
      "Valencia",
      "Software Developer Portfolio",
      "Open Source Developer Tools",
      "Desktop Applications",
      "FFmpeg",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: spanish ? "es_ES" : "en_US",
      alternateLocale: spanish ? "en_US" : "es_ES",
      url: `/${locale}`,
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: site.ogImage[locale],
          type: "image/png",
          width: 1200,
          height: 630,
          alt: `${title}, ${spanish ? locationEs : locationEn}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.ogImage[locale]],
    },
    robots: {
      index: true,
      follow: true,
    },
    manifest: "/site.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B2026" },
  ],
  colorScheme: "light dark",
};

export function PortfolioDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning className={lato.variable}>
      <body>
        <Providers locale={locale}>{children}</Providers>
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
