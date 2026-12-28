import type { Company, Locale } from "@/content";
import type { Metadata, MetadataRoute } from "next";

export function siteOrigin(company: Company): string {
  const value = process.env.SITE_URL || company.domain;
  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw new Error("SITE_URL must be an HTTP(S) origin.");
  return url.origin;
}
export function frenchApproved() {
  return process.env.ARYVART_FRENCH_APPROVED === "true";
}
export function metadata(
  company: Company,
  locale: Locale,
  title: string,
  description: string,
  slug = "",
): Metadata {
  const origin = siteOrigin(company);
  const path = slug ? `/${slug}` : "";
  const url = `${origin}/${locale}${path}`;
  const languages: Record<string, string> = {
    en: `${origin}/en${path}`,
    "x-default": `${origin}/en${path}`,
  };
  if (frenchApproved()) languages.fr = `${origin}/fr${path}`;
  return {
    metadataBase: new URL(origin),
    title: `${title} | ${company.name}`,
    description,
    alternates: { canonical: url, languages },
    robots:
      locale === "fr" && !frenchApproved()
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url,
      siteName: company.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
export function makeSitemap(company: Company): MetadataRoute.Sitemap {
  const origin = siteOrigin(company);
  const locales = frenchApproved() ? ["en", "fr"] : ["en"];
  const paths = [
    "",
    ...company.pages.map((p) => p.slug),
    "products",
    "contact",
  ];
  return locales.flatMap((locale) =>
    paths.map((slug) => ({
      url: `${origin}/${locale}${slug ? `/${slug}` : ""}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((lang) => [
            lang,
            `${origin}/${lang}${slug ? `/${slug}` : ""}`,
          ]),
        ),
      },
    })),
  );
}
